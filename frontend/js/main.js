// DOM Elements
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');
const currentYearElement = document.getElementById('current-year');

// Set current year
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// Mobile menu toggle
if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileMenuToggle.querySelector('i').classList.toggle('fa-times');
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animated counter for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    counters.forEach(counter => {
        const animate = () => {
            const value = +counter.getAttribute('data-target');
            const data = +counter.innerText;
            const time = value / speed;
            
            if (data < value) {
                counter.innerText = Math.ceil(data + time);
                setTimeout(animate, 1);
            } else {
                counter.innerText = value.toLocaleString();
            }
        }
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Initialize animated counters
if (document.querySelector('.stats')) {
    animateCounters();
}

// Tutorials Page Functionality
if (document.querySelector('.tutorials-page')) {
    const categoryLinks = document.querySelectorAll('.category-list a');
    const tutorialSections = document.querySelectorAll('.tutorial-section');
    
    // Show the first section by default
    if (tutorialSections.length > 0) {
        tutorialSections[0].classList.add('active');
    }
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links and sections
            categoryLinks.forEach(l => l.classList.remove('active'));
            tutorialSections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Show corresponding section
            const categoryId = link.getAttribute('data-category');
            const targetSection = document.getElementById(categoryId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

// Quizzes Page Functionality
if (document.querySelector('.quizzes-page')) {
    const quizData = {
        html: [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Home Tool Markup Language",
                    "Hyperlinks and Text Markup Language"
                ],
                correct: 0
            },
            {
                question: "Which HTML tag is used to define an internal style sheet?",
                options: [
                    "<script>",
                    "<style>",
                    "<css>",
                    "<link>"
                ],
                correct: 1
            },
            {
                question: "Which HTML attribute specifies an alternate text for an image?",
                options: [
                    "title",
                    "src",
                    "alt",
                    "href"
                ],
                correct: 2
            },
            {
                question: "Which HTML element is used for the largest heading?",
                options: [
                    "<h6>",
                    "<heading>",
                    "<h1>",
                    "<head>"
                ],
                correct: 2
            },
            {
                question: "What is the correct HTML element for inserting a line break?",
                options: [
                    "<lb>",
                    "<break>",
                    "<br>",
                    "<line>"
                ],
                correct: 2
            }
        ],
        css: [
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style Sheets",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 2
            },
            {
                question: "Which property is used to change the background color?",
                options: [
                    "bgcolor",
                    "color",
                    "background-color",
                    "background"
                ],
                correct: 2
            },
            {
                question: "Which CSS property controls the text size?",
                options: [
                    "text-style",
                    "font-size",
                    "text-size",
                    "font-style"
                ],
                correct: 1
            },
            {
                question: "How do you make each word in a text start with a capital letter?",
                options: [
                    "text-transform: capitalize",
                    "text-transform: uppercase",
                    "text-style: capitalize",
                    "font-transform: capitalize"
                ],
                correct: 0
            },
            {
                question: "Which property is used to change the font of an element?",
                options: [
                    "font-family",
                    "font-style",
                    "font-weight",
                    "text-font"
                ],
                correct: 0
            }
        ],
        javascript: [
            {
                question: "Inside which HTML element do we put the JavaScript?",
                options: [
                    "<script>",
                    "<javascript>",
                    "<js>",
                    "<scripting>"
                ],
                correct: 0
            },
            {
                question: "What is the correct syntax for referring to an external script called 'script.js'?",
                options: [
                    "<script href='script.js'>",
                    "<script name='script.js'>",
                    "<script src='script.js'>",
                    "<script file='script.js'>"
                ],
                correct: 2
            },
            {
                question: "How do you write 'Hello World' in an alert box?",
                options: [
                    "alertBox('Hello World');",
                    "msgBox('Hello World');",
                    "alert('Hello World');",
                    "msg('Hello World');"
                ],
                correct: 2
            },
            {
                question: "How do you create a function in JavaScript?",
                options: [
                    "function = myFunction() {}",
                    "function myFunction() {}",
                    "function:myFunction() {}",
                    "def myFunction() {}"
                ],
                correct: 1
            },
            {
                question: "How do you call a function named 'myFunction'?",
                options: [
                    "call myFunction()",
                    "call function myFunction()",
                    "myFunction()",
                    "execute myFunction()"
                ],
                correct: 2
            }
        ],
        react: [
            {
                question: "What is React?",
                options: [
                    "A database",
                    "A JavaScript library for building user interfaces",
                    "A programming language",
                    "An operating system"
                ],
                correct: 1
            },
            {
                question: "What is JSX?",
                options: [
                    "JavaScript XML",
                    "A type of database",
                    "A styling language",
                    "A testing framework"
                ],
                correct: 0
            },
            {
                question: "Which method is used to update the state in a class component?",
                options: [
                    "updateState()",
                    "setState()",
                    "changeState()",
                    "modifyState()"
                ],
                correct: 1
            },
            {
                question: "What is the correct way to pass a function as a prop in React?",
                options: [
                    "<button onClick={this.handleClick}>Click me</button>",
                    "<button onClick={this.handleClick()}>Click me</button>",
                    "<button click={this.handleClick}>Click me</button>",
                    "<button on-click={this.handleClick}>Click me</button>"
                ],
                correct: 0
            },
            {
                question: "Which hook is used to perform side effects in functional components?",
                options: [
                    "useEffect",
                    "useSideEffect",
                    "useMount",
                    "useLifecycle"
                ],
                correct: 0
            }
        ],
        nodejs: [
            {
                question: "What is Node.js?",
                options: [
                    "A JavaScript runtime built on Chrome's V8 JavaScript engine",
                    "A database system",
                    "A frontend framework",
                    "A CSS preprocessor"
                ],
                correct: 0
            },
            {
                question: "Which of the following is a core module in Node.js?",
                options: [
                    "express",
                    "http",
                    "mongoose",
                    "react"
                ],
                correct: 1
            },
            {
                question: "What is NPM?",
                options: [
                    "Node Package Manager",
                    "New Programming Method",
                    "Node Programming Model",
                    "Node Project Manager"
                ],
                correct: 0
            },
            {
                question: "Which method is used to start a Node.js server?",
                options: [
                    "server.start()",
                    "server.listen()",
                    "server.run()",
                    "server.init()"
                ],
                correct: 1
            },
            {
                question: "What is the purpose of the 'require' function in Node.js?",
                options: [
                    "To require user input",
                    "To include modules",
                    "To validate data",
                    "To handle errors"
                ],
                correct: 1
            }
        ]
    };
    
    let currentQuiz = null;
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedAnswers = [];
    
    const topicButtons = document.querySelectorAll('.topic-btn');
    const quizContent = document.getElementById('quiz-content');
    const quizResults = document.getElementById('quiz-results');
    
    topicButtons.forEach(button => {
        button.addEventListener('click', () => {
            const topic = button.getAttribute('data-topic');
            startQuiz(topic);
            
            // Update active button
            topicButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
    
    function startQuiz(topic) {
        currentQuiz = quizData[topic];
        currentQuestionIndex = 0;
        score = 0;
        selectedAnswers = [];
        
        quizContent.style.display = 'block';
        quizResults.style.display = 'none';
        
        showQuestion();
    }
    
    function showQuestion() {
        if (!currentQuiz || currentQuestionIndex >= currentQuiz.length) {
            showResults();
            return;
        }
        
        const question = currentQuiz[currentQuestionIndex];
        const progressPercentage = ((currentQuestionIndex + 1) / currentQuiz.length) * 100;
        
        quizContent.innerHTML = `
            <div class="quiz-progress">
                <span>Question ${currentQuestionIndex + 1} of ${currentQuiz.length}</span>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                </div>
                <span>${Math.round(progressPercentage)}%</span>
            </div>
            <div class="question-container">
                <h3>${question.question}</h3>
                <div class="options-list">
                    ${question.options.map((option, index) => `
                        <div class="option" data-index="${index}">${option}</div>
                    `).join('')}
                </div>
            </div>
            <div class="quiz-actions">
                <button class="btn btn-secondary" id="prev-btn" ${currentQuestionIndex === 0 ? 'disabled' : ''}>Previous</button>
                <button class="btn btn-primary" id="next-btn" disabled>Next</button>
            </div>
        `;
        
        // Add event listeners to options
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                // Remove selected class from all options
                options.forEach(opt => opt.classList.remove('selected'));
                
                // Add selected class to clicked option
                option.classList.add('selected');
                
                // Store selected answer
                const selectedIndex = parseInt(option.getAttribute('data-index'));
                selectedAnswers[currentQuestionIndex] = selectedIndex;
                
                // Enable next button
                document.getElementById('next-btn').disabled = false;
            });
        });
        
        // Add event listeners to navigation buttons
        document.getElementById('next-btn').addEventListener('click', nextQuestion);
        document.getElementById('prev-btn').addEventListener('click', prevQuestion);
    }
    
    function nextQuestion() {
        // Check if answer is correct
        const question = currentQuiz[currentQuestionIndex];
        if (selectedAnswers[currentQuestionIndex] === question.correct) {
            score++;
        }
        
        currentQuestionIndex++;
        showQuestion();
    }
    
    function prevQuestion() {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            showQuestion();
        }
    }
    
    function showResults() {
        quizContent.style.display = 'none';
        quizResults.style.display = 'block';
        
        const percentage = Math.round((score / currentQuiz.length) * 100);
        document.getElementById('final-score').textContent = `${score}/${currentQuiz.length}`;
        document.getElementById('score-percentage').textContent = `${percentage}%`;
        
        let message = '';
        if (percentage >= 80) {
            message = 'Excellent work! You have a strong understanding of this topic.';
        } else if (percentage >= 60) {
            message = 'Good job! You have a decent understanding, but there\'s room for improvement.';
        } else if (percentage >= 40) {
            message = 'Not bad! Consider reviewing the material to strengthen your knowledge.';
        } else {
            message = 'Keep learning! Review the tutorials and try again to improve your score.';
        }
        
        document.getElementById('result-message').textContent = message;
        
        // Add event listeners to result buttons
        document.getElementById('restart-quiz').addEventListener('click', () => {
            startQuiz(currentQuiz === quizData.html ? 'html' : 
                    currentQuiz === quizData.css ? 'css' : 
                    currentQuiz === quizData.javascript ? 'javascript' : 
                    currentQuiz === quizData.react ? 'react' : 'nodejs');
        });
        
        document.getElementById('new-quiz').addEventListener('click', () => {
            quizResults.style.display = 'none';
            quizContent.innerHTML = `
                <div class="quiz-start">
                    <h2>Select a topic to begin</h2>
                    <p>Choose from the available topics above to start testing your knowledge.</p>
                </div>
            `;
            topicButtons.forEach(btn => btn.classList.remove('active'));
        });
    }
}

// Roadmaps Page Functionality
if (document.querySelector('.roadmaps-page')) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const roadmaps = document.querySelectorAll('.roadmap');
    
    // Show the first roadmap by default
    if (roadmaps.length > 0) {
        roadmaps[0].style.display = 'block';
    }
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const roadmapId = button.getAttribute('data-roadmap');
            
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Hide all roadmaps
            roadmaps.forEach(roadmap => {
                roadmap.style.display = 'none';
            });
            
            // Show selected roadmap
            const selectedRoadmap = document.getElementById(roadmapId);
            if (selectedRoadmap) {
                selectedRoadmap.style.display = 'block';
            }
        });
    });
}

// Projects Page Functionality
if (document.querySelector('.projects-page')) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter projects
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Forum Page Functionality
if (document.querySelector('.forum-page')) {
    // Initialize forum posts from localStorage or create default posts
    let forumPosts = JSON.parse(localStorage.getItem('forumPosts')) || [
        {
            id: 1,
            title: "Welcome to CodeQuest Forum!",
            category: "general",
            author: "Admin",
            date: new Date().toISOString(),
            content: "Welcome to the CodeQuest discussion forum! This is a place where you can ask questions, share knowledge, and connect with fellow learners. Feel free to create new posts or reply to existing ones. Let's learn together!",
            replies: [
                {
                    author: "John Doe",
                    date: new Date().toISOString(),
                    content: "Excited to be part of this community! Looking forward to learning from everyone."
                },
                {
                    author: "Jane Smith",
                    date: new Date().toISOString(),
                    content: "Great initiative! This forum will be very helpful for my learning journey."
                }
            ]
        },
        {
            id: 2,
            title: "Best resources for learning JavaScript?",
            category: "resources",
            author: "Alex Johnson",
            date: new Date(Date.now() - 86400000).toISOString(),
            content: "I'm new to programming and want to focus on JavaScript. What are the best resources you would recommend for a beginner? I'm looking for both free and paid options.",
            replies: [
                {
                    author: "Sarah Williams",
                    date: new Date(Date.now() - 43200000).toISOString(),
                    content: "I highly recommend MDN Web Docs for free resources. For paid courses, check out courses on Udemy or Coursera."
                },
                {
                    author: "Mike Brown",
                    date: new Date(Date.now() - 21600000).toISOString(),
                    content: "JavaScript.info is another great free resource. Also, don't forget to practice with small projects!"
                }
            ]
        },
        {
            id: 3,
            title: "Help with CSS Flexbox",
            category: "help",
            author: "Emily Davis",
            date: new Date(Date.now() - 172800000).toISOString(),
            content: "I'm having trouble understanding CSS Flexbox. I can get basic layouts working, but I struggle with more complex arrangements. Any tips or good tutorials?",
            replies: [
                {
                    author: "Chris Wilson",
                    date: new Date(Date.now() - 86400000).toISOString(),
                    content: "Flexbox Froggy is a great interactive game to learn Flexbox. Also, CSS Tricks has an excellent guide."
                }
            ]
        }
    ];
    
    // Save initial posts to localStorage if it's empty
    if (!localStorage.getItem('forumPosts')) {
        localStorage.setItem('forumPosts', JSON.stringify(forumPosts));
    }
    
    const categoryTabs = document.querySelectorAll('.category-tab');
    const forumPostsContainer = document.getElementById('forum-posts');
    const newPostBtn = document.getElementById('new-post-btn');
    const newPostModal = document.getElementById('new-post-modal');
    const postDetailModal = document.getElementById('post-detail-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const newPostForm = document.getElementById('new-post-form');
    const replyForm = document.getElementById('reply-form');
    
    let currentFilter = 'all';
    let currentPostId = null;
    
    // Render forum posts
    function renderPosts() {
        const filteredPosts = currentFilter === 'all' 
            ? forumPosts 
            : forumPosts.filter(post => post.category === currentFilter);
        
        forumPostsContainer.innerHTML = '';
        
        if (filteredPosts.length === 0) {
            forumPostsContainer.innerHTML = '<p>No posts found in this category.</p>';
            return;
        }
        
        filteredPosts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            postCard.innerHTML = `
                <div class="post-header">
                    <h3 class="post-title">${post.title}</h3>
                    <span class="post-category">${post.category}</span>
                </div>
                <div class="post-meta">
                    <span><i class="fas fa-user"></i> ${post.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
                </div>
                <div class="post-excerpt">${post.content.substring(0, 150)}${post.content.length > 150 ? '...' : ''}</div>
                <div class="post-stats">
                    <span><i class="fas fa-comment"></i> ${post.replies.length} Replies</span>
                </div>
            `;
            
            postCard.addEventListener('click', () => showPostDetail(post.id));
            forumPostsContainer.appendChild(postCard);
        });
    }
    
    // Format date
    function formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
            if (diffHours === 0) {
                const diffMinutes = Math.floor(diffTime / (1000 * 60));
                return diffMinutes <= 1 ? 'Just now' : `${diffMinutes} minutes ago`;
            }
            return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString();
        }
    }
    
    // Show post detail
    function showPostDetail(postId) {
        const post = forumPosts.find(p => p.id === postId);
        if (!post) return;
        
        currentPostId = postId;
        
        document.getElementById('detail-title').textContent = post.title;
        document.getElementById('detail-author').innerHTML = `<i class="fas fa-user"></i> ${post.author}`;
        document.getElementById('detail-date').innerHTML = `<i class="fas fa-calendar"></i> ${formatDate(post.date)}`;
        document.getElementById('detail-category').innerHTML = `<i class="fas fa-tag"></i> ${post.category}`;
        document.getElementById('detail-content').textContent = post.content;
        
        // Render replies
        const repliesList = document.getElementById('replies-list');
        repliesList.innerHTML = '';
        
        if (post.replies.length === 0) {
            repliesList.innerHTML = '<p>No replies yet. Be the first to reply!</p>';
        } else {
            post.replies.forEach(reply => {
                const replyElement = document.createElement('div');
                replyElement.className = 'reply';
                replyElement.innerHTML = `
                    <div class="reply-header">
                        <span><i class="fas fa-user"></i> ${reply.author}</span>
                        <span><i class="fas fa-calendar"></i> ${formatDate(reply.date)}</span>
                    </div>
                    <div class="reply-content">${reply.content}</div>
                `;
                repliesList.appendChild(replyElement);
            });
        }
        
        postDetailModal.classList.add('active');
    }
    
    // Category filter
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            currentFilter = tab.getAttribute('data-category');
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Render filtered posts
            renderPosts();
        });
    });
    
    // New post modal
    newPostBtn.addEventListener('click', () => {
        newPostModal.classList.add('active');
    });
    
    // Close modals
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            newPostModal.classList.remove('active');
            postDetailModal.classList.remove('active');
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === newPostModal) {
            newPostModal.classList.remove('active');
        }
        if (e.target === postDetailModal) {
            postDetailModal.classList.remove('active');
        }
    });
    
    // Submit new post
    newPostForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('post-title').value;
        const category = document.getElementById('post-category').value;
        const content = document.getElementById('post-content').value;
        const author = document.getElementById('post-author').value;
        
        const newPost = {
            id: Date.now(),
            title,
            category,
            content,
            author,
            date: new Date().toISOString(),
            replies: []
        };
        
        forumPosts.unshift(newPost);
        localStorage.setItem('forumPosts', JSON.stringify(forumPosts));
        
        // Reset form and close modal
        newPostForm.reset();
        newPostModal.classList.remove('active');
        
        // Render posts
        renderPosts();
    });
    
    // Submit reply
    replyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const author = document.getElementById('reply-author').value;
        const content = document.getElementById('reply-content').value;
        
        const newReply = {
            author,
            content,
            date: new Date().toISOString()
        };
        
        // Find the post and add the reply
        const postIndex = forumPosts.findIndex(p => p.id === currentPostId);
        if (postIndex !== -1) {
            forumPosts[postIndex].replies.push(newReply);
            localStorage.setItem('forumPosts', JSON.stringify(forumPosts));
            
            // Reset form and show updated post
            replyForm.reset();
            showPostDetail(currentPostId);
            
            // Update post count in the posts list
            renderPosts();
        }
    });
    
    // Initial render
    renderPosts();
}