import React, { useState } from 'react';
import { BookOpen, Clock, CheckCircle, XCircle, Award } from 'lucide-react';

const testData = {
  mathematics: {
    name: "Mathematics",
    icon: "📐",
    questions: [
      {
        id: 1,
        question: "What is the value of sin 90°?",
        options: ["0", "1", "1/2", "√3/2"],
        correct: 1
      },
      {
        id: 2,
        question: "If 2x + 3 = 11, what is x?",
        options: ["3", "4", "5", "6"],
        correct: 1
      },
      {
        id: 3,
        question: "What is the derivative of x²?",
        options: ["x", "2x", "x²", "2"],
        correct: 1
      },
      {
        id: 4,
        question: "The area of a circle with radius 7 cm is:",
        options: ["154 cm²", "144 cm²", "164 cm²", "174 cm²"],
        correct: 0
      },
      {
        id: 5,
        question: "What is the quadratic formula?",
        options: ["x = -b ± √(b²-4ac)/2a", "x = b ± √(b²+4ac)/2a", "x = -b ± √(b²+4ac)/a", "x = b ± √(b²-4ac)/a"],
        correct: 0
      }
    ]
  },
  physics: {
    name: "Physics",
    icon: "⚛️",
    questions: [
      {
        id: 1,
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        correct: 1
      },
      {
        id: 2,
        question: "What is the speed of light in vacuum?",
        options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁷ m/s", "3 × 10⁹ m/s"],
        correct: 0
      },
      {
        id: 3,
        question: "Ohm's Law states that V = ?",
        options: ["I/R", "IR", "I+R", "R/I"],
        correct: 1
      },
      {
        id: 4,
        question: "What is the acceleration due to gravity on Earth?",
        options: ["9.8 m/s²", "10.8 m/s²", "8.8 m/s²", "11.8 m/s²"],
        correct: 0
      },
      {
        id: 5,
        question: "Which law states 'Every action has an equal and opposite reaction'?",
        options: ["First Law", "Second Law", "Third Law", "Law of Gravitation"],
        correct: 2
      }
    ]
  },
  chemistry: {
    name: "Chemistry",
    icon: "🧪",
    questions: [
      {
        id: 1,
        question: "What is the atomic number of Carbon?",
        options: ["4", "6", "8", "12"],
        correct: 1
      },
      {
        id: 2,
        question: "What is the pH of a neutral solution?",
        options: ["0", "7", "14", "1"],
        correct: 1
      },
      {
        id: 3,
        question: "What is the chemical formula of sulfuric acid?",
        options: ["HCl", "HNO₃", "H₂SO₄", "H₃PO₄"],
        correct: 2
      },
      {
        id: 4,
        question: "Which gas is released during photosynthesis?",
        options: ["CO₂", "O₂", "N₂", "H₂"],
        correct: 1
      },
      {
        id: 5,
        question: "What is Avogadro's number?",
        options: ["6.022 × 10²³", "6.022 × 10²²", "6.022 × 10²⁴", "6.022 × 10²¹"],
        correct: 0
      }
    ]
  },
  biology: {
    name: "Biology",
    icon: "🧬",
    questions: [
      {
        id: 1,
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"],
        correct: 2
      },
      {
        id: 2,
        question: "How many chambers does the human heart have?",
        options: ["2", "3", "4", "5"],
        correct: 2
      },
      {
        id: 3,
        question: "What is the basic unit of heredity?",
        options: ["Cell", "Gene", "Chromosome", "DNA"],
        correct: 1
      },
      {
        id: 4,
        question: "Which blood group is the universal donor?",
        options: ["A", "B", "AB", "O"],
        correct: 3
      },
      {
        id: 5,
        question: "What is the process by which plants make food?",
        options: ["Respiration", "Photosynthesis", "Transpiration", "Digestion"],
        correct: 1
      }
    ]
  },
  english: {
    name: "English",
    icon: "📖",
    questions: [
      {
        id: 1,
        question: "Identify the noun in: 'The cat sat on the mat.'",
        options: ["sat", "cat, mat", "the", "on"],
        correct: 1
      },
      {
        id: 2,
        question: "What is the past tense of 'go'?",
        options: ["goed", "went", "gone", "going"],
        correct: 1
      },
      {
        id: 3,
        question: "Which is a metaphor?",
        options: ["He runs like the wind", "Time is money", "The leaves danced", "It was as cold as ice"],
        correct: 1
      },
      {
        id: 4,
        question: "Who wrote 'The Merchant of Venice'?",
        options: ["John Milton", "William Wordsworth", "William Shakespeare", "Charles Dickens"],
        correct: 2
      },
      {
        id: 5,
        question: "What is an antonym of 'ancient'?",
        options: ["old", "modern", "historic", "archaic"],
        correct: 1
      }
    ]
  },
  hindi: {
    name: "Hindi",
    icon: "🇮🇳",
    questions: [
      {
        id: 1,
        question: "'राम' शब्द में कौन सा लिंग है?",
        options: ["स्त्रीलिंग", "पुल्लिंग", "नपुंसकलिंग", "उभयलिंग"],
        correct: 1
      },
      {
        id: 2,
        question: "'मुनिवर' में कौन सी संधि है?",
        options: ["गुण संधि", "वृद्धि संधि", "यण संधि", "दीर्घ संधि"],
        correct: 0
      },
      {
        id: 3,
        question: "'रामायण' के रचयिता कौन हैं?",
        options: ["तुलसीदास", "कबीर", "वाल्मीकि", "सूरदास"],
        correct: 2
      },
      {
        id: 4,
        question: "'हाथी' शब्द का पर्यायवाची क्या है?",
        options: ["गज", "अश्व", "सिंह", "मृग"],
        correct: 0
      },
      {
        id: 5,
        question: "कौन सा शब्द तत्सम है?",
        options: ["हाथ", "सूर्य", "घर", "पानी"],
        correct: 1
      }
    ]
  },
  socialscience: {
    name: "Social Science",
    icon: "🌍",
    questions: [
      {
        id: 1,
        question: "Who was the first Prime Minister of India?",
        options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "B.R. Ambedkar"],
        correct: 1
      },
      {
        id: 2,
        question: "When did India gain independence?",
        options: ["1945", "1946", "1947", "1948"],
        correct: 2
      },
      {
        id: 3,
        question: "Which is the longest river in India?",
        options: ["Yamuna", "Brahmaputra", "Ganga", "Godavari"],
        correct: 2
      },
      {
        id: 4,
        question: "What is the capital of Maharashtra?",
        options: ["Pune", "Nagpur", "Mumbai", "Nashik"],
        correct: 2
      },
      {
        id: 5,
        question: "Who wrote the Indian National Anthem?",
        options: ["Bankim Chandra", "Rabindranath Tagore", "Subhash Bose", "Sarojini Naidu"],
        correct: 1
      }
    ]
  },
  history: {
    name: "History",
    icon: "📜",
    questions: [
      {
        id: 1,
        question: "When was the Battle of Plassey fought?",
        options: ["1757", "1764", "1857", "1947"],
        correct: 0
      },
      {
        id: 2,
        question: "Who founded the Mughal Empire in India?",
        options: ["Akbar", "Babur", "Humayun", "Shah Jahan"],
        correct: 1
      },
      {
        id: 3,
        question: "The Quit India Movement was launched in:",
        options: ["1940", "1942", "1945", "1947"],
        correct: 1
      },
      {
        id: 4,
        question: "Who is known as the 'Father of the Nation'?",
        options: ["Nehru", "Gandhi", "Patel", "Ambedkar"],
        correct: 1
      },
      {
        id: 5,
        question: "The ancient university of Nalanda was in:",
        options: ["Gujarat", "Bihar", "Bengal", "Uttar Pradesh"],
        correct: 1
      }
    ]
  },
  geography: {
    name: "Geography",
    icon: "🗺️",
    questions: [
      {
        id: 1,
        question: "Which is the largest continent?",
        options: ["Africa", "Asia", "Europe", "North America"],
        correct: 1
      },
      {
        id: 2,
        question: "What is the highest mountain peak in the world?",
        options: ["K2", "Kanchenjunga", "Mount Everest", "Makalu"],
        correct: 2
      },
      {
        id: 3,
        question: "Which ocean is the largest?",
        options: ["Atlantic", "Indian", "Pacific", "Arctic"],
        correct: 2
      },
      {
        id: 4,
        question: "The Tropic of Cancer passes through how many Indian states?",
        options: ["6", "7", "8", "9"],
        correct: 2
      },
      {
        id: 5,
        question: "What is the imaginary line at 0° latitude called?",
        options: ["Prime Meridian", "Equator", "Tropic of Cancer", "Arctic Circle"],
        correct: 1
      }
    ]
  },
  civics: {
    name: "Civics",
    icon: "⚖️",
    questions: [
      {
        id: 1,
        question: "How many fundamental rights are there in the Indian Constitution?",
        options: ["5", "6", "7", "8"],
        correct: 1
      },
      {
        id: 2,
        question: "Who is the head of the Indian judiciary?",
        options: ["President", "Prime Minister", "Chief Justice of India", "Law Minister"],
        correct: 2
      },
      {
        id: 3,
        question: "The Right to Education is a:",
        options: ["Fundamental Right", "Directive Principle", "Legal Right", "Natural Right"],
        correct: 0
      },
      {
        id: 4,
        question: "At what age can an Indian citizen vote?",
        options: ["16", "18", "21", "25"],
        correct: 1
      },
      {
        id: 5,
        question: "How many schedules are there in the Indian Constitution?",
        options: ["10", "11", "12", "13"],
        correct: 2
      }
    ]
  },
  economics: {
    name: "Economics",
    icon: "💰",
    questions: [
      {
        id: 1,
        question: "What is the currency of India?",
        options: ["Dollar", "Rupee", "Pound", "Yen"],
        correct: 1
      },
      {
        id: 2,
        question: "GDP stands for:",
        options: ["Gross Domestic Product", "General Domestic Product", "Gross Development Product", "General Development Product"],
        correct: 0
      },
      {
        id: 3,
        question: "The Reserve Bank of India was established in:",
        options: ["1935", "1947", "1950", "1969"],
        correct: 0
      },
      {
        id: 4,
        question: "What is inflation?",
        options: ["Decrease in prices", "Increase in prices", "Stable prices", "Zero prices"],
        correct: 1
      },
      {
        id: 5,
        question: "Which sector is known as the primary sector?",
        options: ["Manufacturing", "Services", "Agriculture", "Technology"],
        correct: 2
      }
    ]
  },
  computer: {
    name: "Computer Science",
    icon: "💻",
    questions: [
      {
        id: 1,
        question: "What does CPU stand for?",
        options: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Computer Program Unit"],
        correct: 0
      },
      {
        id: 2,
        question: "Which is a programming language?",
        options: ["HTML", "HTTP", "URL", "USB"],
        correct: 0
      },
      {
        id: 3,
        question: "What is 1 GB equal to?",
        options: ["1000 MB", "1024 MB", "1000 KB", "1024 KB"],
        correct: 1
      },
      {
        id: 4,
        question: "Who is known as the father of computers?",
        options: ["Steve Jobs", "Bill Gates", "Charles Babbage", "Alan Turing"],
        correct: 2
      },
      {
        id: 5,
        question: "What does RAM stand for?",
        options: ["Random Access Memory", "Read Access Memory", "Run Access Memory", "Rapid Access Memory"],
        correct: 0
      }
    ]
  }
};

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);

  React.useEffect(() => {
    if (selectedSubject && !showResults) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleSubmitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [selectedSubject, showResults]);

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setTimeLeft(300);
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleSubmitTest = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    const test = testData[selectedSubject];
    let correct = 0;
    test.questions.forEach(q => {
      if (answers[q.id] === q.correct) correct++;
    });
    return { correct, total: test.questions.length };
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!selectedSubject) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">CBSE Class 12 Test Portal</h1>
            <p className="text-xl text-gray-600">Select your subject to begin the test</p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Object.entries(testData).map(([key, subject]) => (
              <button
                key={key}
                onClick={() => handleSubjectSelect(key)}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 p-6 group"
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                  {subject.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{subject.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{subject.questions.length} Questions</p>
                <div className="flex items-center justify-center text-indigo-600 font-semibold text-sm">
                  <span>Start Test</span>
                  <span className="ml-2">→</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const test = testData[selectedSubject];

  if (showResults) {
    const { correct, total } = calculateScore();
    const percentage = Math.round((correct / total) * 100);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <Award className="w-24 h-24 mx-auto text-yellow-500 mb-4" />
              <h2 className="text-4xl font-bold text-gray-800 mb-2">Test Complete!</h2>
              <p className="text-xl text-gray-600">{test.name}</p>
            </div>

            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-8 text-white text-center mb-8">
              <div className="text-6xl font-bold mb-2">{percentage}%</div>
              <div className="text-2xl mb-4">Your Score: {correct} / {total}</div>
              <div className="text-lg opacity-90">
                {percentage >= 80 ? "Outstanding Performance! 🎉" :
                 percentage >= 60 ? "Good Work! Keep it up! 👍" :
                 percentage >= 40 ? "Keep Practicing! 💪" :
                 "More revision needed! 📚"}
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Answer Review</h3>
              {test.questions.map((q, idx) => {
                const userAnswer = answers[q.id];
                const isCorrect = userAnswer === q.correct;
                
                return (
                  <div key={q.id} className={`p-4 rounded-lg border-2 ${isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                    <div className="flex items-start gap-3">
                      {isCorrect ? 
                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" /> :
                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      }
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 mb-2">Q{idx + 1}. {q.question}</p>
                        <p className="text-sm text-gray-600">
                          Your answer: <span className={isCorrect ? 'text-green-700 font-medium' : 'text-red-700 font-medium'}>
                            {userAnswer !== undefined ? q.options[userAnswer] : 'Not answered'}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-gray-600">
                            Correct answer: <span className="text-green-700 font-medium">{q.options[q.correct]}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setSelectedSubject(null)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-lg transition-colors text-lg"
            >
              Back to Subject Selection
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = test.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <h2 className="text-3xl font-bold text-gray-800">{test.name}</h2>
            </div>
            <div className="flex items-center gap-2 bg-red-100 px-4 py-2 rounded-lg">
              <Clock className="w-5 h-5 text-red-600" />
              <span className="text-xl font-bold text-red-600">{formatTime(timeLeft)}</span>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestion + 1} of {test.questions.length}</span>
              <span>{Object.keys(answers).length} answered</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / test.questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">{currentQ.question}</h3>
            <div className="space-y-3">
              {currentQ.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(currentQ.id, idx)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    answers[currentQ.id] === idx
                      ? 'border-indigo-600 bg-indigo-50 shadow-md'
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      answers[currentQ.id] === idx
                        ? 'border-indigo-600 bg-indigo-600'
                        : 'border-gray-300'
                    }`}>
                      {answers[currentQ.id] === idx && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-lg">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="flex-1 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-bold py-3 rounded-lg transition-colors"
            >
              Previous
            </button>
            
            {currentQuestion < test.questions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmitTest}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors"
              >
                Submit Test
              </button>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {test.questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentQuestion(idx)}
                className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                  currentQuestion === idx
                    ? 'bg-indigo-600 text-white'
                    : answers[test.questions[idx].id] !== undefined
                    ? 'bg-green-100 text-green-700 border-2 border-green-300'
                    : 'bg-gray-100 text-gray-600 border-2 border-gray-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}