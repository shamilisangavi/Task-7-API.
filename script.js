class UserDataFetcher {
    constructor() {
        this.apiUrl = 'https://jsonplaceholder.typicode.com/users';
        this.users = [];
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        document.getElementById('fetchUsers').addEventListener('click', () => {
            this.fetchUsers();
        });

        document.getElementById('reloadData').addEventListener('click', () => {
            this.fetchUsers();
        });
    }

    async fetchUsers() {
        this.showLoading(true);
        this.hideError();
        this.disableButtons(true);

        try {
            // Simulate network delay for better UX
            await new Promise(resolve => setTimeout(resolve, 1000));

            const response = await fetch(this.apiUrl);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            this.users = await response.json();
            this.displayUsers();
            this.updateStats();
            this.showStats();

        } catch (error) {
            this.handleError(error);
        } finally {
            this.showLoading(false);
            this.disableButtons(false);
        }
    }

    displayUsers() {
        const container = document.getElementById('usersContainer');
        
        if (this.users.length === 0) {
            container.innerHTML = `
                <div class="welcome-message">
                    <i class="bi bi-exclamation-circle"></i>
                    <h3>No users found</h3>
                    <p>Try reloading the data</p>
                </div>
            `;
            return;
        }

        const usersHTML = this.users.map(user => this.createUserCard(user)).join('');
        container.innerHTML = usersHTML;
    }

    createUserCard(user) {
        const firstLetter = user.name.charAt(0).toUpperCase();
        
        return `
            <div class="user-card">
                <div class="user-header">
                    <div class="user-avatar">${firstLetter}</div>
                    <div class="user-info">
                        <h3>${user.name}</h3>
                        <div class="username">@${user.username.toLowerCase()}</div>
                    </div>
                </div>
                
                <div class="user-details">
                    <div class="detail-item">
                        <i class="bi bi-envelope"></i>
                        <span>${user.email}</span>
                    </div>
                    
                    <div class="detail-item">
                        <i class="bi bi-phone"></i>
                        <span>${user.phone}</span>
                    </div>
                    
                    <div class="detail-item">
                        <i class="bi bi-globe"></i>
                        <span>${user.website}</span>
                    </div>
                    
                    <div class="contact-info">
                        <div class="detail-item">
                            <i class="bi bi-building"></i>
                            <span>
                                <strong>Company:</strong> ${user.company.name}<br>
                                <small>${user.company.catchPhrase}</small>
                            </span>
                        </div>
                        
                        <div class="detail-item">
                            <i class="bi bi-geo-alt"></i>
                            <span>
                                <strong>Address:</strong><br>
                                ${user.address.street}, ${user.address.suite}<br>
                                ${user.address.city}, ${user.address.zipcode}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    updateStats() {
        const totalUsers = this.users.length;
        const domains = new Set(this.users.map(user => user.email.split('@')[1])).size;
        const cities = new Set(this.users.map(user => user.address.city)).size;

        document.getElementById('totalUsers').textContent = totalUsers;
        document.getElementById('domainsCount').textContent = domains;
        document.getElementById('citiesCount').textContent = cities;
    }

    showStats() {
        document.getElementById('stats').style.display = 'flex';
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        spinner.style.display = show ? 'flex' : 'none';
    }

    disableButtons(disable) {
        document.getElementById('fetchUsers').disabled = disable;
        document.getElementById('reloadData').disabled = disable;
    }

    handleError(error) {
        console.error('Error fetching users:', error);
        
        let errorMessage = 'Failed to fetch user data. ';
        
        if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
            errorMessage += 'Please check your internet connection and try again.';
        } else if (error.message.includes('HTTP error')) {
            errorMessage += `Server returned an error: ${error.message}`;
        } else {
            errorMessage += error.message;
        }

        this.showError(errorMessage);
        
        // Clear existing users
        document.getElementById('usersContainer').innerHTML = `
            <div class="welcome-message">
                <i class="bi bi-exclamation-triangle"></i>
                <h3>Failed to load data</h3>
                <p>${errorMessage}</p>
            </div>
        `;
        
        // Hide stats
        document.getElementById('stats').style.display = 'none';
    }

    showError(message) {
        const errorDiv = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        
        errorText.textContent = message;
        errorDiv.style.display = 'flex';
    }

    hideError() {
        document.getElementById('errorMessage').style.display = 'none';
    }
}

// Interview Questions Answers (for reference)
const interviewAnswers = {
    q1: "Fetch API is a modern interface for making HTTP requests in JavaScript. It provides a more powerful and flexible feature set than XMLHttpRequest.",
    q2: "Promises are objects that represent the eventual completion (or failure) of an asynchronous operation and its resulting value.",
    q3: "Synchronous code executes line by line, blocking further execution until current operation completes. Asynchronous code allows operations to run in the background without blocking.",
    q4: "Errors in Fetch can be handled using .catch() method or try-catch blocks with async/await. Also check response.ok for HTTP errors.",
    q5: "JSON (JavaScript Object Notation) is a lightweight data interchange format that is easy for humans to read and write and easy for machines to parse and generate.",
    q6: "CORS (Cross-Origin Resource Sharing) is a security mechanism that allows restricted resources on a web page to be requested from another domain outside the domain from which the first resource was served.",
    q7: "JSON can be parsed using JSON.parse() method to convert a JSON string into a JavaScript object.",
    q8: "Async/await is syntactic sugar built on Promises that makes asynchronous code look and behave more like synchronous code.",
    q9: "HTTP status codes are standard response codes given by website servers that indicate the outcome of HTTP requests (e.g., 200 OK, 404 Not Found, 500 Internal Server Error).",
    q10: "REST API (Representational State Transfer API) is an architectural style for designing networked applications that uses HTTP requests to access and use data."
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new UserDataFetcher();
    
    // Enable reload button after first fetch
    document.getElementById('reloadData').disabled = false;
});

// Utility function to test error handling by simulating network failure
function simulateNetworkError() {
    const originalFetch = window.fetch;
    window.fetch = function() {
        return Promise.reject(new TypeError('Failed to fetch'));
    };
    
    setTimeout(() => {
        window.fetch = originalFetch;
    }, 5000);
}

// Uncomment the line below to test error handling
// simulateNetworkError();