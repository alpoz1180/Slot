// Symbols and their images
const symbols = [
    { name: 'cherry', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqQcjBYc6byNb9A7Cec9w5AcqRYm-ckhkAtmenypbOJvvrHiJEqddkEMuJsfOjM1PYPpYtWgR-g7Z1CNjbiXsG-_1s9cCtY1gQ6rWcvEy3i8bYTq13_YN7jw0TsoAkTXDZ7YSmrz5ZtOtaa1P_1Ip7M4QNM9tO701Jha6vjE7uvz-WMSBdFEh9dg1Hj7kvNr5Y1TNYcFU3-KCf-orud3WEyPSZRxraxWrjeuXCj96ZL5OypEjxUwWE5k7Sd43A0vrWIJtl4mJb1bc' },
    { name: 'bell', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEAvENNyty0brfbipM2B9xIfuqJn5jNcXIUdHyRgL3tylhOHEZ_gaZ9Q1ylYgTRtCQ0_tNJDNpeEd9QDZA3_2FHPmZfShy-odO6lhliW8YYpopqC0nrv6IC7CAVw4MLI76HbjnJxwTxcc3bi4WdyUQrgM7cAmBXYH7VXkNy3Mwh6tDnBkj9UIf2A1QGc0-89WHSk2LzydwZKr8L8GQjgVUo4FXM-6jKOZr0BI6a-LAN-sW3l8Y3s0yi3KFM63TozQzCaBfXLclE2U' },
    { name: 'diamond', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWsGf3LcijfKxpDfTsqW5sGhylQCosYk-x_2Zc6TUPpY_Dc4p2C98_N3kdN_QwzO3itDePcjjgy6GNKuVPBiHfqJyWvtvGaVQRGfoLsv2UGn3acjespJapzeP_HhqqA8ipFSFJSRkOMLQdLHVUpvsr8f0jKJOklRjX8JdZ4NlJF83QS7EKV9MQYabiZwQVaOxe8nkWLHEzdZuNP5v1ccOhCuNMw0-w5N-nSlZQXWe812o3jpagKMxaP9yGzWM6yT5GgZv_CgOVrmg' },
    { name: 'seven', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJIQjNlLujJFuApwnxmhuJ5HoNOoRvw-1sT6T3rQ-no7BcM7g-Ab9iYuuV1uV3U2jrqFLdc5lRSfSbiIAYGf6CQ8uRBA22ATPXGpMhgXRA0mwaZA8wUqzBYQBAkErs7HoE6EIVMAxh5YmffMfzB9chvtueSZizu9L8362TJXo9vNHOD2hBmcfX2YKMLHKBO7M2NZ-83DI0WUVNw7_dZap_ASmb54zTfmxBJJ9ZJ7cwn9FC5i-4L0S2Dgr3GGDhlyuc8OemYlCCcqY' },
    { name: 'lemon', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgjakTf3pkPbhXK5m8TPckztu7JTqMZh5v73cskCNeM1G4ZsR60TyD5PK8OoSe88KVKM9AWBE-ErcMoPC4c9EHP4VzmofWLynwtgqDsjVDKvrUZtAEU0Mf_VX-8Ua5KzjzUHrDOZRmGKGv3EB3LSQps9GOJGQvqFV1TdvObtv77HNmMlHqHPsYjksO6BaXp2QN2x2SJWdk_y_Pc-J3tvl6Xz5TjsVwx9JuAlMTXQM3k0o3EveXetei3uWPuGKRFAi9gi8xYsCnncY' }
];

let balance = 1250.00;
let betAmount = 150.00;
let isSpinning = false;

document.addEventListener('DOMContentLoaded', () => {
    updateBalanceDisplay();
    updateBetDisplay();

    // Initialize reels
    const reelContainer = document.querySelector('.grid');
    // Ensure we have 5 reels for large screens
    // The HTML has 5 divs, 2 hidden on mobile.
    // Let's make sure we select them correctly.
    const reels = Array.from(reelContainer.children);

    document.getElementById('spin-button').addEventListener('click', spin);

    // Bet controls
    document.getElementById('bet-slider').addEventListener('input', (e) => {
        betAmount = parseFloat(e.target.value);
        updateBetDisplay();
    });

    document.getElementById('btn-decrease').addEventListener('click', () => adjustBet(-5));
    document.getElementById('btn-increase').addEventListener('click', () => adjustBet(5));
    document.getElementById('btn-bet-min').addEventListener('click', () => setBet('min'));
    document.getElementById('btn-bet-max').addEventListener('click', () => setBet('max'));
    document.getElementById('btn-sub-50').addEventListener('click', () => adjustBet(-50));
    document.getElementById('btn-add-50').addEventListener('click', () => adjustBet(50));
});

function updateBalanceDisplay() {
    document.getElementById('balance-display').textContent = `Balance: $${balance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
}

function updateBetDisplay() {
    document.getElementById('bet-amount-display').textContent = `$${betAmount.toFixed(2)}`;
    document.getElementById('bet-slider').value = betAmount;
}

function adjustBet(amount) {
    if (isSpinning) return;
    let newBet = betAmount + amount;
    if (newBet < 5) newBet = 5;
    if (newBet > 500) newBet = 500;
    betAmount = newBet;
    updateBetDisplay();
}

function setBet(type) {
    if (isSpinning) return;
    if (type === 'min') betAmount = 5;
    if (type === 'max') betAmount = 500;
    updateBetDisplay();
}

function spin() {
    if (isSpinning) return;
    if (balance < betAmount) {
        alert("Not enough balance!");
        return;
    }

    isSpinning = true;
    balance -= betAmount;
    updateBalanceDisplay();
    document.getElementById('win-message').textContent = "Spinning...";
    document.getElementById('win-message').classList.remove('text-primary'); // Remove jackpot color if present
    document.getElementById('win-message').classList.add('text-white');

    const reels = Array.from(document.querySelector('.grid').children);
    const results = [];

    // Animate reels
    reels.forEach((reel, index) => {
        let counter = 0;
        const interval = setInterval(() => {
            const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
            reel.style.backgroundImage = `url("${randomSymbol.url}")`;
            counter++;
        }, 100);

        // Stop reels one by one
        setTimeout(() => {
            clearInterval(interval);
            const finalSymbol = symbols[Math.floor(Math.random() * symbols.length)];
            reel.style.backgroundImage = `url("${finalSymbol.url}")`;
            reel.setAttribute('data-alt', finalSymbol.name); // Store name for checking logic
            results.push(finalSymbol);

            if (results.length === reels.length) {
                checkWin(results);
                isSpinning = false;
            }
        }, 1000 + (index * 500));
    });
}

function checkWin(results) {
    // Basic win logic: Check counts of symbols
    // Since some reels are hidden on mobile, we should probably only check visible reels or assume 5 reels logic always.
    // The CSS hides the last 2 reels on small screens (hidden sm:flex).
    // Let's assume we check all 5 for the game logic, even if user sees 3 on mobile.
    // Or we can check how many reels are visible?
    // Usually slot logic is consistent regardless of viewport. Let's use all 5.

    const counts = {};
    results.forEach(sym => {
        counts[sym.name] = (counts[sym.name] || 0) + 1;
    });

    let winAmount = 0;
    let message = "Try Again!";
    let isWin = false;

    // Simple paytable
    // 5 of a kind: 50x
    // 4 of a kind: 20x
    // 3 of a kind: 5x

    // Check for any symbol having counts >= 3
    for (const [symbol, count] of Object.entries(counts)) {
        if (count === 5) {
            winAmount += betAmount * 50;
            message = `JACKPOT! 5 ${symbol.toUpperCase()}S!`;
            isWin = true;
        } else if (count === 4) {
            winAmount += betAmount * 20;
            message = `Huge Win! 4 ${symbol.toUpperCase()}s!`;
            isWin = true;
        } else if (count === 3) {
            winAmount += betAmount * 5;
            message = `Big Win! 3 ${symbol.toUpperCase()}s!`;
            isWin = true;
        }
    }

    if (isWin) {
        balance += winAmount;
        document.getElementById('win-message').textContent = `${message} +$${winAmount.toFixed(2)}`;
        document.getElementById('win-message').classList.add('text-green-400');
        addToHistory(betAmount, winAmount, true);
    } else {
        document.getElementById('win-message').textContent = "No Win";
        document.getElementById('win-message').classList.add('text-white');
         addToHistory(betAmount, 0, false);
    }
    updateBalanceDisplay();
}

function addToHistory(bet, win, isWin) {
    const historyContainer = document.querySelector('.overflow-y-auto');
    const entry = document.createElement('div');
    entry.className = "flex items-center justify-between rounded-lg bg-white/5 p-3";
    entry.innerHTML = `
        <div class="flex flex-col">
            <span class="text-sm font-medium text-white/70">Bet: $${bet.toFixed(2)}</span>
            <span class="text-lg font-bold ${isWin ? 'text-green-400' : 'text-red-500'}">${isWin ? 'Win' : 'Loss'}</span>
        </div>
        <span class="text-xl font-bold ${isWin ? 'text-green-400' : 'text-red-500'}">${isWin ? '+$' + win.toFixed(2) : '-$' + bet.toFixed(2)}</span>
    `;
    historyContainer.insertBefore(entry, historyContainer.firstChild);
}
