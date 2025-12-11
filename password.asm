;====================================================================
;   PASSWORD STRENGTH CHECKER - 8086 ASSEMBLY (EMU8086)
;   EMU8086-compatible, fixed PUSH/POP and other issues
;   WITH LOOP FOR MULTIPLE PASSWORDS
;====================================================================

.model small
.stack 100h
.data
    ; DOS buffered input: first byte = max length, second = actual length
    input       db 30, ?, 30 dup('$')
    
    title_msg   db 13,10,'   PASSWORD STRENGTH CHECKER',13,10
                db '   =============================',13,10,'$'
    
    prompt      db 13,10,'Enter password (max 28 chars): $'
    continue_msg db 13,10,10,'Check another password? (Y/N): $'
    
    very_weak   db 13,10,'VERY WEAK   $'
    weak        db 13,10,'WEAK        $'
    medium      db 13,10,'MEDIUM      $'
    strong      db 13,10,'STRONG      $'
    very_strong db 13,10,'VERY STRONG $'
    
    sug_len     db 13,10,'Suggestion: Make it at least 8 characters$'
    sug_upper   db 13,10,'Suggestion: Add uppercase letter$'
    sug_lower   db 13,10,'Suggestion: Add lowercase letter$'
    sug_num     db 13,10,'Suggestion: Add a number$'
    sug_sym     db 13,10,'Suggestion: Add a symbol (!@#$%)$'
    
    score       db 0
    has_upper   db 0
    has_lower   db 0
    has_num     db 0
    has_sym     db 0
    
    newline     db 13,10,'$'

.code
main proc
    mov ax, @data
    mov ds, ax

restart_program:
    call clear_screen
    call print_title

    ; password input prompt
    lea dx, prompt
    call print_string
    lea dx, input
    mov ah, 0Ah
    int 21h

    call clear_screen
    call print_title

    call analyze_password
    call show_strength
    call show_suggestion

    ; ask if user wants to check another password
    lea dx, continue_msg
    call print_string
    
    ; get single character input (Y/N)
    mov ah, 01h
    int 21h
    
    ; convert to uppercase for comparison
    cmp al, 'y'
    je restart_program
    cmp al, 'Y'
    je restart_program
    
    ; if not 'Y' or 'y', exit program
    mov ah, 4Ch
    int 21h
main endp

;====================================================================
analyze_password proc
    ; reset flags and score
    mov byte ptr [score], 0
    mov byte ptr [has_upper], 0
    mov byte ptr [has_lower], 0
    mov byte ptr [has_num], 0
    mov byte ptr [has_sym], 0

    lea si, input + 2
    mov cl, byte ptr [input + 1]    ; actual length in CL
    xor ch, ch
    or cx, cx
    jz done_analyze

    ; length scoring
    cmp cl, 8
    jae len_ok
    add byte ptr [score], cl
    jmp check_chars
len_ok:
    add byte ptr [score], 10
    cmp cl, 12
    jb check_chars
    add byte ptr [score], 5

check_chars:
    xor bx, bx
char_loop:
    mov al, [si + bx]               ; current character

    ; uppercase?
    cmp al, 'A'
    jb no_upper
    cmp al, 'Z'
    ja no_upper
    mov byte ptr [has_upper], 1
    jmp next_char
no_upper:

    ; lowercase?
    cmp al, 'a'
    jb no_lower
    cmp al, 'z'
    ja no_lower
    mov byte ptr [has_lower], 1
    jmp next_char
no_lower:

    ; digit?
    cmp al, '0'
    jb no_num
    cmp al, '9'
    ja no_num
    mov byte ptr [has_num], 1
    jmp next_char
no_num:

    ; common symbol ranges: ! - / , : - @ , [ - ` , { - ~
    cmp al, '!'
    jb no_sym
    cmp al, '/'
    jbe is_sym
    cmp al, ':'
    jb no_sym
    cmp al, '@'
    jbe is_sym
    cmp al, '['
    jb no_sym
    cmp al, '`'
    jbe is_sym
    cmp al, '{'
    jb no_sym
    cmp al, '~'
    ja no_sym
is_sym:
    mov byte ptr [has_sym], 1
    jmp next_char
no_sym:

next_char:
    inc bx
    dec cx
    jnz char_loop

    ; bonuses
    cmp byte ptr [has_upper], 1
    jne no_up_bonus
    add byte ptr [score], 10
no_up_bonus:
    cmp byte ptr [has_lower], 1
    jne no_low_bonus
    add byte ptr [score], 10
no_low_bonus:
    cmp byte ptr [has_num], 1
    jne no_num_bonus
    add byte ptr [score], 15
no_num_bonus:
    cmp byte ptr [has_sym], 1
    jne no_sym_bonus
    add byte ptr [score], 20
no_sym_bonus:

    ; cap score at 100
    mov al, byte ptr [score]
    cmp al, 100
    jbe score_ok
    mov byte ptr [score], 100
score_ok:

done_analyze:
    ret
analyze_password endp

;====================================================================
show_strength proc
    mov al, byte ptr [score]

    cmp al, 20
    jb color_red
    cmp al, 40
    jb color_yellow
    cmp al, 60
    jb color_light_green
    cmp al, 80
    jb color_green
    jmp color_bright_green

color_red:
    mov ah, 0Ch
    jmp set_col
color_yellow:
    mov ah, 0Eh
    jmp set_col
color_light_green:
    mov ah, 0Ah
    jmp set_col
color_green:
    mov ah, 02h
    jmp set_col
color_bright_green:
    mov ah, 0Bh
set_col:
    call set_text_color

    mov al, byte ptr [score]   ; restore score into AL for level checks
    cmp al, 20
    jb very_weak_level
    cmp al, 40
    jb weak_level
    cmp al, 60
    jb medium_level
    cmp al, 80
    jb strong_level
    jmp very_strong_level

very_weak_level:
    lea dx, very_weak
    jmp print_str
weak_level:
    lea dx, weak
    jmp print_str
medium_level:
    lea dx, medium
    jmp print_str
strong_level:
    lea dx, strong
    jmp print_str
very_strong_level:
    lea dx, very_strong
print_str:
    call print_string

    ; print '('score')'
    mov dl, '('
    mov ah, 02h
    int 21h

    mov al, byte ptr [score]
    call print_number

    mov dl, ')'
    mov ah, 02h
    int 21h

    mov ah, 07h
    call set_text_color
    ret
show_strength endp

;====================================================================
show_suggestion proc
    mov al, byte ptr [score]
    cmp al, 80
    jae no_suggestion

    ; if length < 8 -> suggest length first
    mov al, byte ptr [input + 1]
    cmp al, 8
    jae len_ok_sug
    lea dx, sug_len
    call print_string
    jmp sug_done
len_ok_sug:

    cmp byte ptr [has_upper], 1
    je up_ok
    lea dx, sug_upper
    call print_string
    jmp sug_done
up_ok:
    cmp byte ptr [has_lower], 1
    je low_ok
    lea dx, sug_lower
    call print_string
    jmp sug_done
low_ok:
    cmp byte ptr [has_num], 1
    je num_ok
    lea dx, sug_num
    call print_string
    jmp sug_done
num_ok:
    cmp byte ptr [has_sym], 1
    je sym_ok
    lea dx, sug_sym
    call print_string
sym_ok:
sug_done:
    ret
no_suggestion:
    ret
show_suggestion endp

;====================================================================
set_text_color proc
    push ax
    push bx
    push cx

    mov bh, 0
    mov bl, ah        ; AH contains chosen color code on entry
    mov cx, 1
    mov al, ' '
    mov ah, 09h
    int 10h

    pop cx
    pop bx
    pop ax
    ret
set_text_color endp

;====================================================================
print_string proc
    mov ah, 09h
    int 21h
    ret
print_string endp

;====================================================================
print_number proc
    ; prints AX as unsigned decimal (caller should set AL; AH is cleared here)
    push ax
    push bx
    push cx
    push dx

    mov ah, 0
    mov bx, 10
    xor cx, cx
divide_loop:
    xor dx, dx
    div bx          ; AX / BX -> quotient in AX, remainder in DX
    push dx
    inc cx
    or ax, ax
    jnz divide_loop

print_loop:
    pop dx
    add dl, '0'
    mov ah, 02h
    mov dl, dl      ; ensure DL contains char (already does)
    int 21h
    loop print_loop

    pop dx
    pop cx
    pop bx
    pop ax
    ret
print_number endp

;====================================================================
print_title proc
    push ax
    mov ah, 0Bh
    call set_text_color
    lea dx, title_msg
    call print_string
    mov ah, 07h
    call set_text_color
    pop ax
    ret
print_title endp

;====================================================================
clear_screen proc
    mov ax, 0600h
    mov bh, 07h
    mov cx, 0000h
    mov dx, 184Fh
    int 10h
    mov ah, 02h
    mov bh, 00h
    mov dx, 0000h
    int 10h
    ret
clear_screen endp

end main