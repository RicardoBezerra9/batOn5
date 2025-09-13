// Script de autenticação do painel administrativo
//
// Esta implementação reproduz o comportamento do login original em JavaScript,
// mas foi escrita em TypeScript. O hash de usuário e senha continua sendo
// comparado com um valor fixo, e a navegação para o dashboard ocorre ao
// pressionar o botão ou a tecla Enter.
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Hash SHA-256 pré-calculado para o usuário e senha autorizados.
const EXPECTED_HASH = '9624f68aa4bf8419b2954bd7746e990224bc2f413485a4d3cb2168cf66ed9187';
const SALT_VALUE = 'b1v1';
function sha256hex(str) {
    return __awaiter(this, void 0, void 0, function* () {
        const enc = new TextEncoder().encode(str);
        const buf = yield crypto.subtle.digest('SHA-256', enc);
        return Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
    });
}
function doLogin() {
    return __awaiter(this, void 0, void 0, function* () {
        const userInput = document.getElementById('user').value.trim();
        const passInput = document.getElementById('pass').value;
        const calc = yield sha256hex(`${userInput}:${passInput}|${SALT_VALUE}`);
        if (calc === EXPECTED_HASH) {
            localStorage.setItem('auth_dashboard', 'ok');
            window.location.href = 'dashboard.html';
        }
        else {
            alert('Usuário ou senha incorretos.');
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('doLogin');
    loginBtn === null || loginBtn === void 0 ? void 0 : loginBtn.addEventListener('click', () => {
        doLogin();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            doLogin();
        }
    });
});
