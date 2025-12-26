import React, { useState } from 'react';
import { BookOpen, Clock, CheckCircle, XCircle, Award } from 'lucide-react';

const testData = {
  mathematics: {
    name: "Mathematics",
    icon: "📐",
    questions: [
      {
        id: 1,
        question: "What is 15 × 12?",
        options: ["180", "175", "190", "185"],
        correct: 0
      },
      {
        id: 2,
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "13"],
        correct: 2
      },
      {
        id: 3,
        question: "What is 25% of 200?",
        options: ["25", "50", "75", "100"],
        correct: 1
      },
      {
        id: 4,
        question: "What is the value of π (pi) approximately?",
        options: ["2.14", "3.14", "4.14", "5.14"],
        correct: 1
      },
      {
        id: 5,
        question: "What is 8³ (8 cubed)?",
        options: ["256", "512", "64", "128"],
        correct: 1
      }
    ]
  },
  science: {
    name: "Science",
    icon: "🔬",
    questions: [
      {
        id: 1,
        question: "What is the chemical symbol for water?",
        options: ["H2O", "O2", "CO2", "H2O2"],
        correct: 0
      },
      {
        id: 2,
        question: "What planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
      },
      {
        id: 3,
        question: "What is the speed of light?",
        options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
        correct: 0
      },
      {
        id: 4,
        question: "What is the largest organ in the human body?",
        options: ["Heart", "Brain", "Liver", "Skin"],
        correct: 3
      },
      {
        id: 5,
        question: "How many bones are in the adult human body?",
        options: ["186", "206", "226", "246"],
        correct: 1
      }
    ]
  },
  history: {
    name: "History",
    icon: "📚",
    questions: [
      {
        id: 1,
        question: "In which year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2
      },
      {
        id: 2,
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
        correct: 1
      },
      {
        id: 3,
        question: "Which ancient wonder was located in Egypt?",
        options: ["Hanging Gardens", "Colossus of Rhodes", "Great Pyramid", "Lighthouse of Alexandria"],
        correct: 2
      },
      {
        id: 4,
        question: "When did the French Revolution begin?",
        options: ["1776", "1789", "1799", "1804"],
        correct: 1
      },
      {
        id: 5,
        question: "Who invented the printing press?",
        options: ["Leonardo da Vinci", "Johannes Gutenberg", "Isaac Newton", "Galileo Galilei"],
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
        question: "Which is a synonym of 'happy'?",
        options: ["Sad", "Joyful", "Angry", "Tired"],
        correct: 1
      },
      {
        id: 2,
        question: "What is the plural of 'child'?",
        options: ["Childs", "Childes", "Children", "Childrens"],
        correct: 2
      },
      {
        id: 3,
        question: "Which is the correct spelling?",
        options: ["Recieve", "Receive", "Receeve", "Receve"],
        correct: 1
      },
      {
        id: 4,
        question: "What part of speech is 'quickly'?",
        options: ["Noun", "Verb", "Adjective", "Adverb"],
        correct: 3
      },
      {
        id: 5,
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correct: 1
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">MCQ Test Platform</h1>
            <p className="text-xl text-gray-600">Select a subject to start your test</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(testData).map(([key, subject]) => (
              <button
                key={key}
                onClick={() => handleSubjectSelect(key)}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 p-8 group"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {subject.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{subject.name}</h3>
                <p className="text-gray-600">{subject.questions.length} Questions</p>
                <div className="mt-4 flex items-center justify-center text-indigo-600 font-semibold">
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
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
                {percentage >= 80 ? "Excellent work! 🎉" :
                 percentage >= 60 ? "Good job! 👍" :
                 percentage >= 40 ? "Keep practicing! 💪" :
                 "Don't give up! 📚"}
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
              Back to Subjects
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = test.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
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
