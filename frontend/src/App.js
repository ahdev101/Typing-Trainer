import React, { useState, useEffect, useCallback, useRef } from 'react';
import './App.css';
import TypingTest from './components/TypingTest';
import ResultsPanel from './components/ResultsPanel';
import HistoryPanel from './components/HistoryPanel';
import StatisticsPanel from './components/StatisticsPanel';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import Toast from './components/Toast';
import Settings from './components/Settings';
import { useAuth } from './context/AuthContext';

// Predefined passages for each difficulty level
const PASSAGES = {
  beginner: [
    "The quick brown fox jumps over the lazy dog. This is a simple sentence for beginners.",
    "Hello world! Welcome to typing practice. Start slow and build your speed gradually.",
    "Practice makes perfect. Keep typing every day to improve your skills and accuracy.",
    "Type carefully and focus on accuracy first. Speed will come with consistent practice.",
    "A cat sat on the mat. The dog ran in the yard. Simple words help you learn faster.",
    "I love to read books and write stories. Reading helps improve vocabulary and writing skills.",
    "The sun shines bright in the blue sky. Birds fly high above the green trees.",
    "My friend likes to play games. We have fun together every weekend.",
    "Learning new things is exciting. Every day brings new opportunities to grow.",
    "The computer helps us work faster. Technology makes life easier and more fun.",
    "Good habits lead to success. Practice and patience are keys to improvement.",
    "Family and friends are important. They support us through good and bad times.",
    "Nature is beautiful and peaceful. Walking in the park makes me feel happy.",
    "Music brings joy to our hearts. Listening to songs can change our mood.",
    "Healthy food gives us energy. Eating well helps our body stay strong."
  ],
  intermediate: [
    "The art of typing requires both speed and precision. Professional typists can achieve remarkable speeds while maintaining high accuracy rates. Regular practice is essential for improvement.",
    "Modern technology has transformed how we communicate. Typing skills are more important than ever in our digital world. Efficient typing can save hours of work each week.",
    "Programming languages have evolved significantly over the decades. From assembly to high-level languages, each generation brings new capabilities and challenges for developers.",
    "The internet connects billions of people worldwide. Information flows instantly across continents, enabling collaboration and knowledge sharing on an unprecedented scale.",
    "Education systems around the world are adapting to digital learning. Online courses and virtual classrooms have become standard tools for modern education.",
    "Climate change represents one of the greatest challenges facing humanity today. Scientists worldwide are working to understand its impacts and develop sustainable solutions.",
    "The global economy has become increasingly interconnected through trade and technology. International cooperation is essential for addressing shared challenges.",
    "Renewable energy sources like solar and wind power are becoming more affordable and efficient. These technologies offer hope for a sustainable future.",
    "Social media platforms have revolutionized how people connect and share information. However, they also raise important questions about privacy and digital well-being.",
    "Artificial intelligence is transforming industries from healthcare to transportation. Machine learning algorithms can analyze vast datasets to identify patterns and make predictions.",
    "Remote work has become increasingly common in many industries. This shift requires new skills and tools for effective collaboration and communication.",
    "Scientific research drives innovation and discovery across all fields. Collaboration between researchers accelerates progress and expands our understanding.",
    "Cultural diversity enriches our communities and workplaces. Embracing different perspectives leads to more creative and effective solutions.",
    "Financial literacy is crucial for making informed decisions about money. Understanding budgeting and investing helps people achieve their long-term goals.",
    "Physical fitness and mental health are closely connected. Regular exercise and mindfulness practices contribute to overall well-being."
  ],
  advanced: [
    "The complexity of modern software systems demands sophisticated architectural patterns and design principles. Microservices, containerization, and cloud-native technologies have revolutionized how applications are built and deployed. Developers must master multiple programming paradigms to create scalable, maintainable solutions.",
    "Artificial intelligence and machine learning algorithms are transforming industries from healthcare to finance. Neural networks can process vast amounts of data, identifying patterns that would be impossible for humans to detect. However, ethical considerations and bias mitigation remain critical challenges.",
    "Quantum computing represents a paradigm shift in computational capabilities. Unlike classical bits, quantum bits can exist in superposition, enabling parallel processing of information. This technology promises breakthroughs in cryptography, drug discovery, and optimization problems.",
    "The evolution of web technologies has enabled rich, interactive experiences that rival native applications. Progressive Web Apps combine the best of web and mobile, offering offline capabilities, push notifications, and app-like interfaces. Modern frameworks abstract away complexity while providing powerful tools for developers.",
    "Cybersecurity has become paramount as our reliance on digital infrastructure grows. Threat actors employ increasingly sophisticated techniques, from social engineering to zero-day exploits. Organizations must implement defense-in-depth strategies, combining technical controls with user education and incident response planning.",
    "Blockchain technology extends far beyond cryptocurrencies, offering decentralized solutions for supply chain management, digital identity, and smart contracts. The immutable nature of distributed ledgers provides transparency and trust in transactions without requiring central authorities.",
    "Data science combines statistical analysis, machine learning, and domain expertise to extract meaningful insights from complex datasets. Effective data scientists must understand both the technical tools and the business context to deliver actionable recommendations.",
    "DevOps practices bridge the gap between development and operations teams, emphasizing automation, continuous integration, and infrastructure as code. These methodologies reduce deployment times and improve system reliability through iterative improvement.",
    "User experience design requires deep understanding of human psychology and behavior. Designers must balance aesthetic appeal with functional usability, creating interfaces that are both beautiful and intuitive for diverse user populations.",
    "Cloud computing architectures enable organizations to scale resources dynamically based on demand. Serverless computing models further abstract infrastructure management, allowing developers to focus on business logic rather than server configuration.",
    "The Internet of Things connects billions of devices, generating unprecedented amounts of data. This connectivity enables smart cities, predictive maintenance, and personalized experiences, but also raises concerns about privacy and security.",
    "Natural language processing has advanced significantly with transformer architectures and large language models. These systems can understand context, generate human-like text, and perform complex reasoning tasks across multiple domains.",
    "Sustainable software development considers environmental impact throughout the development lifecycle. Energy-efficient algorithms, optimized resource usage, and carbon-aware computing are becoming priorities for environmentally conscious organizations.",
    "Distributed systems must handle network partitions, node failures, and eventual consistency. Consensus algorithms like Raft and Paxos ensure data integrity across distributed databases and microservices architectures.",
    "Human-computer interaction research explores how people interact with technology, informing the design of more intuitive interfaces. Multimodal interactions combining voice, gesture, and touch create richer user experiences."
  ]
};

function App() {
  const { isAuthenticated, token, loading: authLoading } = useAuth();
  const [theme, setTheme] = useState('light');
  const [testResult, setTestResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [authMode, setAuthMode] = useState(null); // 'login' or 'register'
  const [filters, setFilters] = useState({
    difficulty: '',
    duration: '',
    limit: 10
  });
  const [toast, setToast] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const isLoadingHistoryRef = useRef(false);

  // Load theme preference and settings from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('typing-speed-theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Load and apply customization settings
    const savedSettings = localStorage.getItem('typing-speed-settings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        
        // Apply font
        if (settings.passageFont) {
          document.documentElement.style.setProperty('--passage-font', settings.passageFont);
        }
        
        // Apply text size
        if (settings.textSize) {
          document.documentElement.style.setProperty('--text-size-multiplier', `${settings.textSize / 100}`);
        }
        
        // Apply custom colors if custom theme
        if (settings.theme === 'custom' && settings.customColors) {
          document.documentElement.style.setProperty('--custom-primary', settings.customColors.primary);
          document.documentElement.style.setProperty('--custom-secondary', settings.customColors.secondary);
          document.documentElement.style.setProperty('--custom-bg', settings.customColors.background);
          document.documentElement.style.setProperty('--custom-text', settings.customColors.text);
        }
        
        // Apply theme if different from saved theme
        if (settings.theme && settings.theme !== savedTheme) {
          setTheme(settings.theme);
          document.documentElement.setAttribute('data-theme', settings.theme);
          localStorage.setItem('typing-speed-theme', settings.theme);
        }
      } catch (e) {
        console.error('Error loading settings:', e);
      }
    }
  }, []);

  const loadHistoryFromLocalStorage = useCallback(() => {
    const stored = localStorage.getItem('typing-speed-history');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const filtered = parsed.slice(0, 10);
        setHistory(prevHistory => {
          const prevStr = JSON.stringify(prevHistory);
          const newStr = JSON.stringify(filtered);
          if (prevStr !== newStr) {
            return filtered;
          }
          return prevHistory;
        });
      } catch (e) {
        console.error('Error parsing localStorage history:', e);
      }
    }
  }, []);

  const loadHistory = useCallback(async () => {
    // Prevent multiple simultaneous requests
    if (isLoadingHistoryRef.current) return;
    
    isLoadingHistoryRef.current = true;
    try {
      // Build query string with filters
      const params = new URLSearchParams();
      if (filters.difficulty) params.append('difficulty', filters.difficulty);
      if (filters.duration) params.append('duration', filters.duration);
      if (filters.limit) params.append('limit', filters.limit);
      
      const queryString = params.toString();
      const url = `http://localhost:4000/api/results${queryString ? '?' + queryString : ''}`;
      
      const headers = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch(url, { headers });
      if (response.ok) {
        const data = await response.json();
        const newHistory = data.data || [];
        // Only update if data actually changed
        setHistory(prevHistory => {
          const prevStr = JSON.stringify(prevHistory);
          const newStr = JSON.stringify(newHistory);
          if (prevStr !== newStr) {
            return newHistory;
          }
          return prevHistory;
        });
      } else {
        // Fallback to localStorage
        loadHistoryFromLocalStorage();
      }
    } catch (error) {
      console.log('Backend unavailable, using localStorage fallback');
      loadHistoryFromLocalStorage();
    } finally {
      isLoadingHistoryRef.current = false;
    }
  }, [filters.difficulty, filters.duration, filters.limit, token, loadHistoryFromLocalStorage]);

  const loadStatistics = async () => {
    try {
      const headers = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('http://localhost:4000/api/results/stats', { headers });
      if (response.ok) {
        const data = await response.json();
        setStatistics(data.stats);
      }
    } catch (error) {
      console.log('Failed to load statistics');
    }
  };

  // Load statistics on mount and when auth changes
  useEffect(() => {
    loadStatistics();
  }, [token]);

  // Load history when filters change or auth changes
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('typing-speed-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleSectionChange = (section) => {
    if (section === 'settings') {
      setShowSettings(true);
    } else {
      setActiveSection(section);
      setAuthMode(null); // Close auth modal when navigating
      // Reset test result when switching sections
      if (section !== 'test') {
        setTestResult(null);
      }
    }
  };

  const handleShowAuth = (mode = 'login') => {
    setAuthMode(mode);
    setActiveSection('auth');
  };

  const handleTestComplete = async (result) => {
    setTestResult(result);

    // Save to backend
    try {
      const headers = {
        'Content-Type': 'application/json',
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      console.log('Saving test result:', result);
      
      const response = await fetch('http://localhost:4000/api/results', {
        method: 'POST',
        headers,
        body: JSON.stringify(result),
      });

      if (!response.ok) {
        // Parse error response from backend
        let errorMessage = 'Failed to save to backend';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.message || errorMessage;
          console.error('Backend error saving result:', {
            status: response.status,
            statusText: response.statusText,
            error: errorMessage,
            data: errorData,
            sentData: result
          });
        } catch (parseError) {
          console.error('Error parsing backend response:', parseError);
          console.error('Response status:', response.status, response.statusText);
        }
        
        // Show error to user
        setToast({ 
          message: `Failed to save result: ${errorMessage}`, 
          type: 'error' 
        });
        
        // Still throw to trigger localStorage fallback
        throw new Error(errorMessage);
      }
      
      const responseData = await response.json();
      console.log('Result saved successfully:', responseData);
      
      // Success - show confirmation
      setToast({ 
        message: 'Test result saved successfully!', 
        type: 'success' 
      });
    } catch (error) {
      // Check if it's a network error (backend not running)
      if (error.message === 'Failed to fetch' || error.message.includes('NetworkError') || error.name === 'TypeError') {
        console.log('Backend unavailable (network error), saving to localStorage');
      } else {
        console.log('Backend error, saving to localStorage as fallback:', error.message);
      }
      
      // Fallback to localStorage
      const stored = localStorage.getItem('typing-speed-history') || '[]';
      try {
        const history = JSON.parse(stored);
        history.unshift(result);
        // Keep only last 50 results
        const limited = history.slice(0, 50);
        localStorage.setItem('typing-speed-history', JSON.stringify(limited));
        console.log('Result saved to localStorage successfully');
      } catch (e) {
        console.error('Error saving to localStorage:', e);
        setToast({ 
          message: 'Failed to save result to localStorage', 
          type: 'error' 
        });
      }
    }

    // Reload history and statistics
    loadHistory();
    loadStatistics();
  };

  const handleRestart = () => {
    setTestResult(null);
  };

  const renderContent = () => {
    if (activeSection === 'home') {
      return <HomePage onStartPractice={() => handleSectionChange('test')} />;
    } else if (activeSection === 'auth' && !isAuthenticated) {
      return authMode === 'register' ? (
        <Register 
          onSwitchToLogin={() => setAuthMode('login')}
          onRegisterSuccess={() => {
            setToast({ message: 'Registration successful!', type: 'success' });
            setActiveSection('home');
            setAuthMode(null);
          }}
        />
      ) : (
        <Login 
          onSwitchToRegister={() => setAuthMode('register')}
          onLoginSuccess={() => {
            setToast({ message: 'Login successfully!', type: 'success' });
            setActiveSection('home');
            setAuthMode(null);
          }}
        />
      );
    } else if (activeSection === 'test') {
      return !testResult ? (
        <TypingTest 
          passages={PASSAGES} 
          onTestComplete={handleTestComplete}
        />
      ) : (
        <ResultsPanel 
          result={testResult} 
          onRestart={handleRestart}
        />
      );
    } else if (activeSection === 'stats') {
      return <StatisticsPanel statistics={statistics} />;
    } else if (activeSection === 'history') {
      return (
        <HistoryPanel 
          history={history} 
          filters={filters}
          onFilterChange={setFilters}
        />
      );
    }
  };

  // Show loading state while auth is being verified
  if (authLoading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navigation 
        theme={theme}
        onThemeToggle={toggleTheme}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        onShowAuth={handleShowAuth}
      />

      <main className="app-main">
        <div className="app-container">
          {renderContent()}
        </div>
      </main>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {showSettings && (
        <Settings 
          onClose={() => setShowSettings(false)}
          currentTheme={theme}
          onThemeChange={(newTheme) => {
            setTheme(newTheme);
            localStorage.setItem('typing-speed-theme', newTheme);
            document.documentElement.setAttribute('data-theme', newTheme);
          }}
        />
      )}
    </div>
  );
}

export default App;

