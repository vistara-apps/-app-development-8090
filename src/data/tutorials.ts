export interface Tutorial {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  stepCount: number;
  premium: boolean;
  steps: TutorialStep[];
}

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  action?: string;
}

export const tutorials: Tutorial[] = [
  {
    id: 'crypto-basics',
    title: 'Cryptocurrency Fundamentals',
    description: 'Learn the core concepts of cryptocurrency, blockchain technology, and digital wallets.',
    icon: '₿',
    duration: '30 min',
    difficulty: 'Beginner',
    stepCount: 6,
    premium: false,
    steps: [
      {
        id: 'what-is-crypto',
        title: 'What is Cryptocurrency?',
        description: 'Cryptocurrency is a digital form of money that uses cryptography to secure transactions and control the creation of new units. Unlike traditional currencies controlled by governments and banks, cryptocurrencies operate on decentralized networks.',
        action: 'Explore the key differences between traditional money and cryptocurrency using our interactive comparison tool below.'
      },
      {
        id: 'blockchain-basics',
        title: 'Understanding Blockchain',
        description: 'Blockchain is the underlying technology that powers cryptocurrencies. Think of it as a digital ledger that records all transactions across a network of computers, making it nearly impossible to change or hack.',
        action: 'Visualize how blocks are connected in a blockchain using our interactive blockchain explorer.'
      },
      {
        id: 'digital-wallets',
        title: 'Digital Wallets Explained',
        description: 'A digital wallet is software that stores your cryptocurrency. It contains your private keys, which are like passwords that prove ownership of your crypto. Wallets can be hot (connected to internet) or cold (offline).',
        action: 'Set up a practice wallet in our simulator to understand how wallet addresses and keys work.'
      },
      {
        id: 'types-of-crypto',
        title: 'Types of Cryptocurrency',
        description: 'There are thousands of cryptocurrencies, but they generally fall into categories: Bitcoin (digital gold), Ethereum (smart contract platform), stablecoins (price-stable), and altcoins (alternative cryptocurrencies).',
        action: 'Browse different cryptocurrency types and their use cases in our interactive catalog.'
      },
      {
        id: 'security-basics',
        title: 'Crypto Security Fundamentals',
        description: 'Security is paramount in crypto. Key concepts include: never share your private keys, use strong passwords, enable two-factor authentication, and be aware of common scams like phishing and fake websites.',
        action: 'Take our security quiz to test your knowledge of crypto safety best practices.'
      },
      {
        id: 'getting-started',
        title: 'Your First Steps',
        description: 'Ready to start? Begin with small amounts, choose reputable exchanges, start with well-known cryptocurrencies like Bitcoin or Ethereum, and always do your own research before investing.',
        action: 'Create a personal crypto learning plan based on your interests and risk tolerance.'
      }
    ]
  },
  {
    id: 'wallet-security',
    title: 'Advanced Wallet Security',
    description: 'Master wallet security with multi-signature setups, hardware wallets, and recovery strategies.',
    icon: '🛡️',
    duration: '45 min',
    difficulty: 'Intermediate',
    stepCount: 8,
    premium: true,
    steps: [
      {
        id: 'security-threats',
        title: 'Understanding Security Threats',
        description: 'Learn about common attack vectors including phishing, malware, social engineering, and how to protect yourself from each type of threat.',
        action: 'Identify security threats in simulated scenarios and learn how to respond appropriately.'
      },
      {
        id: 'hardware-wallets',
        title: 'Hardware Wallet Deep Dive',
        description: 'Explore how hardware wallets provide the highest level of security by keeping your private keys offline and requiring physical confirmation for transactions.',
        action: 'Compare different hardware wallet options and set up a simulated hardware wallet.'
      },
      {
        id: 'multisig-wallets',
        title: 'Multi-Signature Wallets',
        description: 'Understand how multi-signature wallets require multiple private keys to authorize transactions, providing enhanced security for large amounts.',
        action: 'Create a multi-signature wallet setup in our sandbox environment.'
      },
      {
        id: 'recovery-strategies',
        title: 'Backup and Recovery',
        description: 'Learn best practices for backing up your wallet, including seed phrase storage, recovery testing, and inheritance planning.',
        action: 'Practice wallet recovery scenarios and create a personal backup strategy.'
      },
      {
        id: 'cold-storage',
        title: 'Cold Storage Solutions',
        description: 'Explore various cold storage methods including paper wallets, hardware wallets, and air-gapped computers for maximum security.',
        action: 'Set up different types of cold storage solutions in our simulated environment.'
      },
      {
        id: 'operational-security',
        title: 'Operational Security (OPSEC)',
        description: 'Learn how to maintain security in your daily crypto operations, including secure browsing, software updates, and transaction verification.',
        action: 'Complete an OPSEC checklist and implement security measures in your practice environment.'
      },
      {
        id: 'emergency-procedures',
        title: 'Emergency Response',
        description: 'Prepare for security incidents with proper response procedures, including how to secure compromised accounts and transfer funds to safety.',
        action: 'Simulate emergency scenarios and practice your response procedures.'
      },
      {
        id: 'advanced-features',
        title: 'Advanced Security Features',
        description: 'Explore cutting-edge security features like time-locks, dead man switches, and social recovery systems.',
        action: 'Configure advanced security features in supported wallet applications.'
      }
    ]
  },
  {
    id: 'smart-contracts',
    title: 'Introduction to Smart Contracts',
    description: 'Discover how smart contracts work and interact with decentralized applications (DApps).',
    icon: '📜',
    duration: '60 min',
    difficulty: 'Intermediate',
    stepCount: 7,
    premium: true,
    steps: [
      {
        id: 'what-are-smart-contracts',
        title: 'What Are Smart Contracts?',
        description: 'Smart contracts are self-executing contracts with terms directly written into code. They automatically execute when predetermined conditions are met.',
        action: 'Examine a simple smart contract and understand how it executes automatically.'
      },
      {
        id: 'ethereum-platform',
        title: 'Ethereum: The Smart Contract Platform',
        description: 'Learn why Ethereum is the leading platform for smart contracts and how it enables decentralized applications.',
        action: 'Explore the Ethereum ecosystem and see how different DApps use smart contracts.'
      },
      {
        id: 'interacting-with-dapps',
        title: 'Using Decentralized Applications',
        description: 'Understand how to connect your wallet to DApps and interact with smart contracts safely.',
        action: 'Connect to simulated DApps and practice common interactions like swapping tokens.'
      },
      {
        id: 'gas-and-fees',
        title: 'Understanding Gas and Transaction Fees',
        description: 'Learn how gas works in Ethereum, how to estimate costs, and strategies for optimizing transaction fees.',
        action: 'Calculate gas costs for different types of transactions and learn fee optimization strategies.'
      },
      {
        id: 'defi-basics',
        title: 'Decentralized Finance (DeFi) Basics',
        description: 'Explore how smart contracts enable decentralized finance applications like lending, borrowing, and trading.',
        action: 'Try basic DeFi operations in a simulated environment, including lending and swapping.'
      },
      {
        id: 'nfts-overview',
        title: 'Non-Fungible Tokens (NFTs)',
        description: 'Understand how NFTs use smart contracts to represent unique digital ownership and their various use cases.',
        action: 'Mint a practice NFT and understand the smart contract mechanics behind it.'
      },
      {
        id: 'risks-and-security',
        title: 'Smart Contract Risks',
        description: 'Learn about common smart contract vulnerabilities, audit processes, and how to interact safely with DApps.',
        action: 'Review security checklists and practice identifying potential risks in smart contract interactions.'
      }
    ]
  },
  {
    id: 'trading-basics',
    title: 'Cryptocurrency Trading Fundamentals',
    description: 'Learn the basics of buying, selling, and trading cryptocurrencies safely.',
    icon: '📈',
    duration: '40 min',
    difficulty: 'Beginner',
    stepCount: 6,
    premium: false,
    steps: [
      {
        id: 'exchange-types',
        title: 'Types of Cryptocurrency Exchanges',
        description: 'Understand the differences between centralized exchanges (CEX), decentralized exchanges (DEX), and peer-to-peer platforms.',
        action: 'Compare different exchange types and their pros and cons for various trading needs.'
      },
      {
        id: 'order-types',
        title: 'Understanding Order Types',
        description: 'Learn about market orders, limit orders, stop-loss orders, and when to use each type for optimal trading.',
        action: 'Practice placing different order types in our simulated trading environment.'
      },
      {
        id: 'reading-charts',
        title: 'Reading Price Charts',
        description: 'Master the basics of reading cryptocurrency price charts, including candlesticks, support/resistance levels, and trends.',
        action: 'Analyze real price charts and identify key patterns and trends.'
      },
      {
        id: 'risk-management',
        title: 'Risk Management Strategies',
        description: 'Learn essential risk management techniques including position sizing, diversification, and setting stop-losses.',
        action: 'Create a personal risk management plan and practice implementing it in trades.'
      },
      {
        id: 'market-analysis',
        title: 'Basic Market Analysis',
        description: 'Introduction to fundamental and technical analysis for making informed trading decisions.',
        action: 'Perform basic analysis on selected cryptocurrencies and make practice trading decisions.'
      },
      {
        id: 'trading-psychology',
        title: 'Trading Psychology',
        description: 'Understand the emotional aspects of trading and develop discipline to stick to your trading plan.',
        action: 'Complete exercises designed to improve trading discipline and emotional control.'
      }
    ]
  }
];