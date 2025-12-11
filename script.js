// Password strength checker JavaScript implementation
class PasswordStrengthChecker {
    constructor() {
        this.password = "";
        this.score = 0;
        this.strength = "";
        this.criteria = {
            length: { valid: false, weight: 30 },
            uppercase: { valid: false, weight: 15 },
            lowercase: { valid: false, weight: 15 },
            numbers: { valid: false, weight: 20 },
            symbols: { valid: false, weight: 20 },
            noSequential: { valid: false, weight: 10 },
            noRepeated: { valid: false, weight: 10 }
        };
        this.suggestions = [];
    }
    
    checkPassword(password) {
        this.password = password;
        this.score = 0;
        this.suggestions = [];
        
        // Check each criterion
        this.criteria.length.valid = password.length >= 8;
        this.criteria.uppercase.valid = /[A-Z]/.test(password);
        this.criteria.lowercase.valid = /[a-z]/.test(password);
        this.criteria.numbers.valid = /[0-9]/.test(password);
        this.criteria.symbols.valid = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        this.criteria.noSequential.valid = !this.hasSequentialChars(password);
        this.criteria.noRepeated.valid = !this.hasRepeatedChars(password);
        
        // Calculate score
        Object.keys(this.criteria).forEach(key => {
            if (this.criteria[key].valid) {
                this.score += this.criteria[key].weight;
            }
        });
        
        // Length bonus
        if (password.length >= 12) this.score += 10;
        if (password.length >= 16) this.score += 10;
        
        // Cap score at 100
        this.score = Math.min(this.score, 100);
        
        // Determine strength
        if (this.score >= 90) this.strength = "VERY STRONG";
        else if (this.score >= 75) this.strength = "STRONG";
        else if (this.score >= 60) this.strength = "MEDIUM";
        else if (this.score >= 40) this.strength = "WEAK";
        else this.strength = "VERY WEAK";
        
        // Generate suggestions
        this.generateSuggestions();
        
        return {
            score: this.score,
            strength: this.strength,
            criteria: this.criteria,
            suggestions: this.suggestions
        };
    }
    
    hasSequentialChars(password) {
        for (let i = 0; i < password.length - 2; i++) {
            const char1 = password.charCodeAt(i);
            const char2 = password.charCodeAt(i + 1);
            const char3 = password.charCodeAt(i + 2);
            
            if (char2 === char1 + 1 && char3 === char2 + 1) {
                return true;
            }
        }
        return false;
    }
    
    hasRepeatedChars(password) {
        for (let i = 0; i < password.length - 2; i++) {
            if (password[i] === password[i + 1] && password[i] === password[i + 2]) {
                return true;
            }
        }
        return false;
    }
    
    generateSuggestions() {
        this.suggestions = [];
        
        if (!this.criteria.length.valid) {
            this.suggestions.push("Make password at least 8 characters long");
        }
        
        if (!this.criteria.uppercase.valid) {
            this.suggestions.push("Add at least one uppercase letter (A-Z)");
        }
        
        if (!this.criteria.lowercase.valid) {
            this.suggestions.push("Add at least one lowercase letter (a-z)");
        }
        
        if (!this.criteria.numbers.valid) {
            this.suggestions.push("Add at least one number (0-9)");
        }
        
        if (!this.criteria.symbols.valid) {
            this.suggestions.push("Add at least one symbol (!@#$% etc.)");
        }
        
        if (!this.criteria.noSequential.valid) {
            this.suggestions.push("Avoid sequential characters (abc, 123)");
        }
        
        if (!this.criteria.noRepeated.valid) {
            this.suggestions.push("Avoid repeated characters (aaa, 111)");
        }
        
        if (this.password.length < 12 && this.suggestions.length === 0) {
            this.suggestions.push("Consider making password longer (12+ characters)");
        }
    }
    
    generateStrongPassword() {
        const uppercase = "ABCDEFGHJKLMNPQRSTUVWXYZ";
        const lowercase = "abcdefghijkmnpqrstuvwxyz";
        const numbers = "23456789";
        const symbols = "!@#$%&*";
        
        let password = "";
        
        // Ensure at least one of each type
        password += uppercase[Math.floor(Math.random() * uppercase.length)];
        password += lowercase[Math.floor(Math.random() * lowercase.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += symbols[Math.floor(Math.random() * symbols.length)];
        
        // Fill remaining characters randomly
        const allChars = uppercase + lowercase + numbers + symbols;
        for (let i = 0; i < 8; i++) {
            password += allChars[Math.floor(Math.random() * allChars.length)];
        }
        
        // Shuffle the password
        password = password.split('').sort(() => 0.5 - Math.random()).join('');
        
        return password;
    }
}

// EMU8086 Assembly Simulator
class Emu8086Simulator {
    constructor() {
        this.reset();
    }
    
    reset() {
        // Initialize registers
        this.registers = {
            AX: 0x0000,
            BX: 0x0000,
            CX: 0x0000,
            DX: 0x0000,
            SI: 0x0000,
            DI: 0x0000,
            SP: 0x0100,
            BP: 0x0000,
            CS: 0x1000,
            DS: 0x2000,
            ES: 0x3000,
            SS: 0x4000,
            IP: 0x0000,
            FLAGS: 0x0000
        };
        
        // Initialize memory
        this.memory = new Array(0x10000).fill(0);
        
        // Initialize data segment with assembly variables
        this.dataSegmentStart = 0x2000;
        
        // Password input buffer structure:
        // Byte 0: Max length (30)
        // Byte 1: Actual length
        // Bytes 2-31: Password characters
        this.memory[this.dataSegmentStart] = 30; // max length
        this.memory[this.dataSegmentStart + 1] = 0; // actual length (initially 0)
        
        // Initialize other variables from assembly code
        this.scoreAddr = this.dataSegmentStart + 0x20;
        this.hasUpperAddr = this.dataSegmentStart + 0x21;
        this.hasLowerAddr = this.dataSegmentStart + 0x22;
        this.hasNumAddr = this.dataSegmentStart + 0x23;
        this.hasSymAddr = this.dataSegmentStart + 0x24;
        
        // Initialize these to 0
        this.memory[this.scoreAddr] = 0;
        this.memory[this.hasUpperAddr] = 0;
        this.memory[this.hasLowerAddr] = 0;
        this.memory[this.hasNumAddr] = 0;
        this.memory[this.hasSymAddr] = 0;
        this.output = "";
        this.assemblyResult = {
            score: 0,
            strength: "NOT ANALYZED",
            hasUpper: false,
            hasLower: false,
            hasNum: false,
            hasSym: false,
            suggestions: []
        };
        
        this.instructionPointer = 0;
        this.isRunning = false;
    }
    
    setPassword(password) {
        // Clear previous password
        for (let i = 2; i < 32; i++) {
            this.memory[this.dataSegmentStart + i] = '$'.charCodeAt(0);
        }
        
        // Set new password
        const len = Math.min(password.length, 30);
        this.memory[this.dataSegmentStart + 1] = len;
        
        for (let i = 0; i < len; i++) {
            this.memory[this.dataSegmentStart + 2 + i] = password.charCodeAt(i);
        }
    }
    
    simulateAssembly() {
        this.output = "";
        this.assemblyResult.score = 0;
        
        // Get password from buffer
        const passwordLength = this.memory[this.dataSegmentStart + 1];
        let password = "";
        for (let i = 0; i < passwordLength; i++) {
            const charCode = this.memory[this.dataSegmentStart + 2 + i];
            if (charCode !== '$'.charCodeAt(0)) {
                password += String.fromCharCode(charCode);
            }
        }
        
        this.output += "PASSWORD STRENGTH CHECKER - 8086 ASSEMBLY SIMULATION\n";
        this.output += "====================================================\n\n";
        this.output += `Analyzing password: "${password}"\n`;
        this.output += `Password length: ${passwordLength}\n\n`;
        
        // Reset flags
        this.memory[this.scoreAddr] = 0;
        this.memory[this.hasUpperAddr] = 0;
        this.memory[this.hasLowerAddr] = 0;
        this.memory[this.hasNumAddr] = 0;
        this.memory[this.hasSymAddr] = 0;
        
        // Length scoring (simplified version of assembly logic)
        let score = 0;
        if (passwordLength >= 8) {
            score += 10;
            if (passwordLength >= 12) {
                score += 5;
            }
        } else {
            score += passwordLength; // Each character counts as 1 point
        }
        
        this.output += `Length score: ${score}\n`;
        
        // Character analysis
        let hasUpper = false;
        let hasLower = false;
        let hasNum = false;
        let hasSym = false;
        
        for (let i = 0; i < passwordLength; i++) {
            const char = password[i];
            
            if (char >= 'A' && char <= 'Z') {
                hasUpper = true;
                this.output += `  Char '${char}': Uppercase letter\n`;
            } else if (char >= 'a' && char <= 'z') {
                hasLower = true;
                this.output += `  Char '${char}': Lowercase letter\n`;
            } else if (char >= '0' && char <= '9') {
                hasNum = true;
                this.output += `  Char '${char}': Number\n`;
            } else if ("!@#$%^&*()_+-=[]{}|;:,.<>?/".includes(char)) {
                hasSym = true;
                this.output += `  Char '${char}': Symbol\n`;
            } else {
                this.output += `  Char '${char}': Other character\n`;
            }
        }
        
        // Bonuses (from assembly code)
        if (hasUpper) score += 10;
        if (hasLower) score += 10;
        if (hasNum) score += 15;
        if (hasSym) score += 20;
        
        // Cap at 100
        score = Math.min(score, 100);
        
        this.output += `\nBonuses:\n`;
        this.output += `  Uppercase: ${hasUpper ? '+10' : '+0'}\n`;
        this.output += `  Lowercase: ${hasLower ? '+10' : '+0'}\n`;
        this.output += `  Numbers: ${hasNum ? '+15' : '+0'}\n`;
        this.output += `  Symbols: ${hasSym ? '+20' : '+0'}\n`;
        this.output += `\nTotal score: ${score}\n`;
        
        // Determine strength
        let strength = "";
        if (score < 20) {
            strength = "VERY WEAK";
        } else if (score < 40) {
            strength = "WEAK";
        } else if (score < 60) {
            strength = "MEDIUM";
        } else if (score < 80) {
            strength = "STRONG";
        } else {
            strength = "VERY STRONG";
        }
        
        this.output += `\nStrength: ${strength}\n`;
        
        // Generate suggestions (following assembly logic)
        const suggestions = [];
        if (score < 80) {
            if (passwordLength < 8) {
                suggestions.push("Make it at least 8 characters");
            } else if (!hasUpper) {
                suggestions.push("Add uppercase letter");
            } else if (!hasLower) {
                suggestions.push("Add lowercase letter");
            } else if (!hasNum) {
                suggestions.push("Add a number");
            } else if (!hasSym) {
                suggestions.push("Add a symbol (!@#$%)");
            }
        }
        
        if (suggestions.length > 0) {
            this.output += `\nSuggestions:\n`;
            suggestions.forEach(s => this.output += `  - ${s}\n`);
        }
        
        // Update assembly result
        this.assemblyResult.score = score;
        this.assemblyResult.strength = strength;
        this.assemblyResult.hasUpper = hasUpper;
        this.assemblyResult.hasLower = hasLower;
        this.assemblyResult.hasNum = hasNum;
        this.assemblyResult.hasSym = hasSym;
        this.assemblyResult.suggestions = suggestions;
        
        // Update memory values
        this.memory[this.scoreAddr] = score;
        this.memory[this.hasUpperAddr] = hasUpper ? 1 : 0;
        this.memory[this.hasLowerAddr] = hasLower ? 1 : 0;
        this.memory[this.hasNumAddr] = hasNum ? 1 : 0;
        this.memory[this.hasSymAddr] = hasSym ? 1 : 0;
        
        return this.output;
    }
    
}

// Main application
document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('passwordInput');
    const togglePassword = document.getElementById('togglePassword');
    const checkBtn = document.getElementById('checkBtn');
    const simulateBtn = document.getElementById('simulateBtn');
    const randomBtn = document.getElementById('randomBtn');
    const strengthFill = document.getElementById('strengthFill');
    const strengthLabel = document.getElementById('strengthLabel');
    const criteriaList = document.getElementById('criteriaList');
    const strengthDetails = document.getElementById('strengthDetails');
    const suggestions = document.getElementById('suggestions');
    const scoreBreakdown = document.getElementById('scoreBreakdown');
    const assemblyOutput = document.getElementById('assemblyOutput');
    const comparisonTable = document.getElementById('comparisonTable');
    const assemblyCodeDisplay = document.getElementById('assemblyCodeDisplay');
    const copyAsmBtn = document.getElementById('copyAsmBtn');
    const downloadAsmBtn = document.getElementById('downloadAsmBtn');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const runAssemblyBtn = document.getElementById('runAssemblyBtn');
    const stepAssemblyBtn = document.getElementById('stepAssemblyBtn');
    const resetAssemblyBtn = document.getElementById('resetAssemblyBtn');
    
    let assemblySourceText = "";

    // Initialize classes
    const passwordChecker = new PasswordStrengthChecker();
    const emuSimulator = new Emu8086Simulator();
    
    // Display assembly code
    loadAssemblyCode();
    
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
    
    // Real-time password analysis
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        updatePasswordAnalysis(password);
    });
    
    // Check password button
    checkBtn.addEventListener('click', function() {
        updatePasswordAnalysis(passwordInput.value);
    });
    
    // Run assembly simulation
    simulateBtn.addEventListener('click', function() {
        const password = passwordInput.value;
        emuSimulator.setPassword(password);
                const output = emuSimulator.simulateAssembly();
                assemblyOutput.textContent = output;
                
                // Update comparison table
        updateComparisonTable(password);
        
        document.querySelector('[data-tab="simulation"]').click();
    });
    
    // Generate random password
    randomBtn.addEventListener('click', function() {
        const strongPassword = passwordChecker.generateStrongPassword();
        passwordInput.value = strongPassword;
        passwordInput.type = 'text';
        togglePassword.innerHTML = '<i class="fas fa-eye-slash"></i>';
        
        updatePasswordAnalysis(strongPassword);
        
                // Also update assembly simulation
                emuSimulator.setPassword(strongPassword);
                const output = emuSimulator.simulateAssembly();
                assemblyOutput.textContent = output;
                
                updateComparisonTable(strongPassword);
    });
    
    // Assembly simulation buttons
    runAssemblyBtn.addEventListener('click', function() {
        const password = passwordInput.value;
        emuSimulator.setPassword(password);
        const output = emuSimulator.simulateAssembly();
        assemblyOutput.textContent = output;
    });
    
    stepAssemblyBtn.addEventListener('click', function() {
        // In a real implementation, this would step through instructions
        // For this demo, we'll just show a message
        assemblyOutput.textContent += "\n[STEP] Executing next instruction...\n";
        assemblyOutput.scrollTop = assemblyOutput.scrollHeight;
    });
    
    resetAssemblyBtn.addEventListener('click', function() {
        emuSimulator.reset();
        assemblyOutput.textContent = "Simulation reset. Ready to execute.";
    });

    copyAsmBtn.addEventListener('click', async function() {
        if (!assemblySourceText) {
            await loadAssemblyCode();
        }

        if (!assemblySourceText) {
            copyAsmBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Load failed';
            setTimeout(() => copyAsmBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Assembly Code', 1500);
            return;
        }

        const originalHtml = copyAsmBtn.innerHTML;
        try {
            await copyTextToClipboard(assemblySourceText);
            copyAsmBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => copyAsmBtn.innerHTML = originalHtml, 1500);
        } catch (err) {
            copyAsmBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Copy failed';
            setTimeout(() => copyAsmBtn.innerHTML = originalHtml, 1500);
        }
    });

    downloadAsmBtn.addEventListener('click', async function() {
        if (!assemblySourceText) {
            await loadAssemblyCode();
        }
        if (!assemblySourceText) return;

        const blob = new Blob([assemblySourceText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'password.asm';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
    
    function updatePasswordAnalysis(password) {
        if (!password) {
            // Reset UI
            strengthFill.style.width = '0%';
            strengthLabel.textContent = 'Enter Password';
            criteriaList.innerHTML = '';
            strengthDetails.innerHTML = '<p>Enter a password to see analysis</p>';
            suggestions.innerHTML = '';
            scoreBreakdown.innerHTML = '<p>Enter a password to see score breakdown</p>';
            return;
        }
        
        const result = passwordChecker.checkPassword(password);
        
        // Update strength meter
        const width = result.score + '%';
        strengthFill.style.width = width;
        strengthLabel.textContent = `${result.strength} (${result.score}/100)`;
        
        // Update criteria list
        criteriaList.innerHTML = '';
        Object.keys(result.criteria).forEach(key => {
            const item = document.createElement('li');
            item.className = 'criteria-item';
            
            let criterionName = '';
            switch(key) {
                case 'length': criterionName = 'At least 8 characters'; break;
                case 'uppercase': criterionName = 'Uppercase letter'; break;
                case 'lowercase': criterionName = 'Lowercase letter'; break;
                case 'numbers': criterionName = 'Number'; break;
                case 'symbols': criterionName = 'Symbol'; break;
                case 'noSequential': criterionName = 'No sequential chars'; break;
                case 'noRepeated': criterionName = 'No repeated chars'; break;
            }
            
            const status = result.criteria[key].valid ? 'valid' : 'invalid';
            const statusText = result.criteria[key].valid ? '✓' : '✗';
            
            item.innerHTML = `
                <span>${criterionName}</span>
                <span class="criteria-status ${status}">${statusText}</span>
            `;
            
            criteriaList.appendChild(item);
        });
        
        // Update strength details
        let strengthColor = '#ff5555';
        if (result.score >= 90) strengthColor = '#00ff88';
        else if (result.score >= 75) strengthColor = '#00cc66';
        else if (result.score >= 60) strengthColor = '#ffff00';
        else if (result.score >= 40) strengthColor = '#ffaa00';
        
        strengthDetails.innerHTML = `
            <p><strong>Password Strength:</strong> <span style="color: ${strengthColor}">${result.strength}</span></p>
            <p><strong>Score:</strong> ${result.score}/100</p>
            <p><strong>Length:</strong> ${password.length} characters</p>
        `;
        
        // Update suggestions
        if (result.suggestions.length > 0) {
            suggestions.innerHTML = `
                <h4><i class="fas fa-lightbulb"></i> Suggestions to improve:</h4>
                <ul>
                    ${result.suggestions.map(s => `<li>${s}</li>`).join('')}
                </ul>
            `;
        } else {
            suggestions.innerHTML = `
                <h4><i class="fas fa-check-circle"></i> Excellent password!</h4>
                <p>Your password meets all recommended criteria.</p>
            `;
        }
        
        // Update score breakdown
        scoreBreakdown.innerHTML = `
            <p><strong>Score Calculation:</strong></p>
            <ul>
                <li>Length: ${password.length >= 8 ? '10 points' : `${password.length} points`} ${password.length >= 12 ? '+ 5 bonus' : ''}</li>
                <li>Uppercase letter: ${result.criteria.uppercase.valid ? '15 points' : '0 points'}</li>
                <li>Lowercase letter: ${result.criteria.lowercase.valid ? '15 points' : '0 points'}</li>
                <li>Number: ${result.criteria.numbers.valid ? '20 points' : '0 points'}</li>
                <li>Symbol: ${result.criteria.symbols.valid ? '20 points' : '0 points'}</li>
                <li>No sequential chars: ${result.criteria.noSequential.valid ? '10 points' : '0 points'}</li>
                <li>No repeated chars: ${result.criteria.noRepeated.valid ? '10 points' : '0 points'}</li>
            </ul>
        `;
        
        // Update comparison table if needed
        updateComparisonTable(password);
    }
    
    function updateComparisonTable(password) {
        if (!password) {
            comparisonTable.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center;">Enter a password to see comparison</td>
                </tr>
            `;
            return;
        }
        
        // Get JavaScript results
        const jsResult = passwordChecker.checkPassword(password);
        
        // Get assembly results (simulate if not already done)
        if (emuSimulator.assemblyResult.strength === "NOT ANALYZED") {
            emuSimulator.setPassword(password);
            emuSimulator.simulateAssembly();
        }
        
        const asmResult = emuSimulator.assemblyResult;
        
        // Create comparison rows
        const rows = [
            {
                criterion: 'Password Length',
                jsValue: password.length,
                asmValue: password.length,
                match: true
            },
            {
                criterion: 'Score',
                jsValue: jsResult.score,
                asmValue: asmResult.score,
                match: jsResult.score === asmResult.score
            },
            {
                criterion: 'Strength Level',
                jsValue: jsResult.strength,
                asmValue: asmResult.strength,
                match: jsResult.strength === asmResult.strength
            },
            {
                criterion: 'Has Uppercase',
                jsValue: jsResult.criteria.uppercase.valid ? 'Yes' : 'No',
                asmValue: asmResult.hasUpper ? 'Yes' : 'No',
                match: jsResult.criteria.uppercase.valid === asmResult.hasUpper
            },
            {
                criterion: 'Has Lowercase',
                jsValue: jsResult.criteria.lowercase.valid ? 'Yes' : 'No',
                asmValue: asmResult.hasLower ? 'Yes' : 'No',
                match: jsResult.criteria.lowercase.valid === asmResult.hasLower
            },
            {
                criterion: 'Has Numbers',
                jsValue: jsResult.criteria.numbers.valid ? 'Yes' : 'No',
                asmValue: asmResult.hasNum ? 'Yes' : 'No',
                match: jsResult.criteria.numbers.valid === asmResult.hasNum
            },
            {
                criterion: 'Has Symbols',
                jsValue: jsResult.criteria.symbols.valid ? 'Yes' : 'No',
                asmValue: asmResult.hasSym ? 'Yes' : 'No',
                match: jsResult.criteria.symbols.valid === asmResult.hasSym
            }
        ];
        
        comparisonTable.innerHTML = rows.map(row => `
            <tr>
                <td>${row.criterion}</td>
                <td>${row.jsValue}</td>
                <td>${row.asmValue}</td>
                <td class="${row.match ? 'match' : 'mismatch'}">
                    ${row.match ? '✓ Match' : '✗ Mismatch'}
                </td>
            </tr>
        `).join('');
    }
    
    async function loadAssemblyCode() {
        // Prefer fetching the file when available; otherwise fall back to inline.
        const inlineNode = document.getElementById('assemblySourceText');
        const inlineText = inlineNode ? normalizeAssemblyText(inlineNode.textContent) : "";

        const shouldSkipFetch = location.protocol === 'file:' && inlineText;

        if (!shouldSkipFetch) {
            try {
                const response = await fetch('password.asm');
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                const text = await response.text();
                renderAssembly(text);
                return;
            } catch (error) {
                console.warn("Fetch password.asm failed, falling back to inline content if present.", error);
            }
        }

        if (inlineText) {
            renderAssembly(inlineText);
        } else {
            assemblySourceText = "";
            assemblyCodeDisplay.textContent = "Unable to load assembly code.";
        }
    }

    function renderAssembly(text) {
        assemblySourceText = text;
        const pre = document.createElement('pre');
        pre.className = 'asm-pre';
        pre.textContent = text;
        assemblyCodeDisplay.innerHTML = '';
        assemblyCodeDisplay.appendChild(pre);
    }

    function normalizeAssemblyText(raw) {
        if (!raw) return "";
        const lines = raw.replace(/\r\n/g, '\n').split('\n');
        // Drop leading empty lines
        while (lines.length && lines[0].trim() === '') lines.shift();
        // Drop trailing empty lines
        while (lines.length && lines[lines.length - 1].trim() === '') lines.pop();

        // Remove common indentation to avoid HTML indent affecting display
        const indentLengths = lines
            .filter(l => l.trim().length > 0)
            .map(l => l.match(/^(\s*)/)[1].length);
        const commonIndent = indentLengths.length ? Math.min(...indentLengths) : 0;
        const dedented = lines.map(l => l.slice(commonIndent)).join('\n');
        return dedented;
    }

    async function copyTextToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        }

        // Fallback for environments without Clipboard API (e.g., some file:// contexts)
        return new Promise((resolve, reject) => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                resolve();
            } catch (err) {
                reject(err);
            } finally {
                document.body.removeChild(textarea);
            }
        });
    }
});