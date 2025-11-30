// app.js - Base Gems demo
const connectBtn = document.getElementById('connectBtn');
const switchBtn = document.getElementById('switchBtn');
const walletInfo = document.getElementById('walletInfo');
const balanceEl = document.getElementById('balance');

const rollBtn = document.getElementById('rollBtn');
const diceEl = document.getElementById('dice');
const resultEl = document.getElementById('result');
const gemsEl = document.getElementById('gems');

let provider = null;
let signer = null;
let gems = 0;

const BASE_CHAIN_ID_HEX = '0x212'; // 8453

async function connectWallet() {
  if (!window.ethereum) {
    walletInfo.innerText = 'MetaMask/Wallet não detectada.';
    return;
  }
  try {
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    const address = await signer.getAddress();
    walletInfo.innerText = 'Conectado: ' + address;
    await showBalance();
    rollBtn.disabled = false;
    window.ethereum.on('accountsChanged', () => location.reload());
    window.ethereum.on('chainChanged', () => location.reload());
  } catch (err) {
    walletInfo.innerText = 'Erro ao conectar: ' + (err.message || err);
  }
}

async function showBalance() {
  if (!signer) return;
  try {
    const address = await signer.getAddress();
    const bal = await provider.getBalance(address);
    balanceEl.innerText = 'Saldo (ETH): ' + ethers.formatEther(bal);
    const chain = await provider.getNetwork();
    balanceEl.innerText += '\nChain: ' + chain.name + ' (' + chain.chainId + ')';
  } catch (err) {
    balanceEl.innerText = 'Erro ao buscar saldo: ' + err.message;
  }
}

async function switchToBase() {
  if (!window.ethereum) {
    walletInfo.innerText = 'MetaMask/Wallet não detectada.';
    return;
  }
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: BASE_CHAIN_ID_HEX }]
    });
    walletInfo.innerText = 'Solicitada troca para Base.';
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    await showBalance();
  } catch (err) {
    walletInfo.innerText = 'Não foi possível trocar de rede automaticamente: ' + (err.message || err);
    console.warn(err);
  }
}

function rollDice() {
  // simulate a 6-sided dice
  const value = Math.floor(Math.random()*6)+1;
  diceEl.innerText = value;
  if (value >= 5) {
    gems += 1;
    resultEl.innerText = '🎉 Parabéns! Você ganhou 1 Base Gem!';
  } else {
    resultEl.innerText = 'Tente novamente — precisa tirar 5 ou 6 para ganhar.';
  }
  gemsEl.innerText = 'Gemas: ' + gems;
}

// Attach events
connectBtn.onclick = connectWallet;
switchBtn.onclick = switchToBase;
rollBtn.onclick = rollDice;
