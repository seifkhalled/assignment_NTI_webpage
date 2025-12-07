document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------
    // 1. Smooth Scrolling for Navigation
    // ------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });


    // ------------------------------------
    // 2. Interactive Feature: Classification Demo
    // ------------------------------------
    const classifyButton = document.getElementById('classify-btn');
    const classificationResult = document.getElementById('classification-result');
    let dataPoint = 1;

    classifyButton.addEventListener('click', () => {
        // Simple simulation of an ML model output
        const isSpam = Math.random() < 0.3; // 30% chance of being "Spam"
        const className = isSpam ? '**SPAM** (Junk Email)' : '**NOT SPAM** (Important Message)';
        
        // Simulating the data the model is classifying
        const dataInput = dataPoint % 2 === 0 ? "Subject: WIN A FREE IPHONE NOW!" : "Subject: Q4 Earnings Report Attached";

        // Displaying the result with a transition
        classificationResult.style.opacity = 0;
        setTimeout(() => {
            classificationResult.innerHTML = `
                <p><strong>New Data Point (${dataPoint}):</strong> ${dataInput}</p>
                <p><strong>ML Model Output:</strong> Classified as ${className}</p>
                <p style="font-size:0.9em; color:#007bff; margin-top:5px;">This demonstrates a simple **Binary Classification** task.</p>
            `;
            classificationResult.style.opacity = 1;
        }, 300);

        dataPoint++;
    });


    // ------------------------------------
    // 3. Interactive Feature: Mini Quiz
    // ------------------------------------
    const quizData = [
        {
            question: "1. Which type of ML uses **labeled data** to train its model?",
            options: ["Unsupervised Learning", "Reinforcement Learning", "Supervised Learning", "Deep Learning"],
            answer: "Supervised Learning"
        },
        {
            question: "2. Finding hidden groupings (like customer segments) in data is an example of:",
            options: ["Classification", "Regression", "Clustering", "Supervision"],
            answer: "Clustering"
        },
        {
            question: "3. Which ML type involves an agent maximizing a **reward** in an environment?",
            options: ["Reinforcement Learning", "Supervised Learning", "Unsupervised Learning"],
            answer: "Reinforcement Learning"
        },
        {
            question: "4. If a model predicts a **continuous numerical value** (like a stock price), the task is called:",
            options: ["Classification", "Regression", "Clustering"],
            answer: "Regression"
        }
    ];

    const quizQuestionsContainer = document.getElementById('quiz-questions');
    const submitQuizButton = document.getElementById('submit-quiz-btn');
    const quizResult = document.getElementById('quiz-result');

    // Function to render the quiz questions
    function renderQuiz() {
        quizData.forEach((q, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.classList.add('quiz-question');
            questionDiv.innerHTML = `<p>${q.question}</p>`;

            q.options.forEach((option, optionIndex) => {
                const optionLabel = document.createElement('label');
                optionLabel.classList.add('quiz-option');
                optionLabel.innerHTML = `
                    <input type="radio" name="question-${index}" value="${option}">
                    ${option}
                `;
                questionDiv.appendChild(optionLabel);
            });
            quizQuestionsContainer.appendChild(questionDiv);
        });
    }

    // Function to check if all questions are answered
    function checkAllAnswered() {
        const totalQuestions = quizData.length;
        let answeredCount = 0;
        for (let i = 0; i < totalQuestions; i++) {
            const radios = document.getElementsByName(`question-${i}`);
            if (Array.from(radios).some(radio => radio.checked)) {
                answeredCount++;
            }
        }
        submitQuizButton.disabled = answeredCount !== totalQuestions;
    }

    // Event listener for checking completeness (using event delegation)
    quizQuestionsContainer.addEventListener('change', checkAllAnswered);

    // Event listener for submitting the quiz
    submitQuizButton.addEventListener('click', () => {
        let score = 0;
        quizData.forEach((q, index) => {
            const radios = document.getElementsByName(`question-${index}`);
            const selectedOption = Array.from(radios).find(radio => radio.checked);

            if (selectedOption && selectedOption.value === q.answer) {
                score++;
            }
        });

        // Display results
        const totalQuestions = quizData.length;
        const percentage = (score / totalQuestions) * 100;
        let feedback = '';

        if (percentage === 100) {
            feedback = '🎉 Excellent! You are an ML master!';
        } else if (percentage >= 75) {
            feedback = '👍 Great job! You have a strong foundation.';
        } else {
            feedback = 'Keep practicing! Review the sections above to improve.';
        }

        quizResult.innerHTML = `
            <h3>Quiz Complete!</h3>
            <p>Your Score: <strong>${score} / ${totalQuestions}</strong> (${percentage.toFixed(0)}%)</p>
            <p>${feedback}</p>
        `;

        submitQuizButton.disabled = true; // Prevent multiple submissions
    });

    // Initialize the quiz
    renderQuiz();


    // ------------------------------------
    // 4. Contact Form Submission (Simulation)
    // ------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission success
        const name = document.getElementById('name').value;
        formMessage.style.backgroundColor = '#d4edda'; // Light green for success
        formMessage.style.color = '#155724'; // Dark green text
        formMessage.innerHTML = `Thank you, **${name}**! Your message has been received. We will be in touch soon.`;
        
        // Clear the form after a simulated successful submission
        contactForm.reset();

        // Clear the success message after a few seconds
        setTimeout(() => {
            formMessage.innerHTML = '';
            formMessage.style.backgroundColor = 'transparent';
        }, 5000);
    });

});