/* Dark Theme */
body.dark {
    background-color: #211c19;
    color: #f5efe6;
}

body.dark section {
    background-color: #302722;
    color: #f5efe6;
}

body.dark section h2,
body.dark #books h3 {
    color: #e5c49b;
}

body.dark #books article {
    background-color: #493b32;
    color: white;
}

body.dark table {
    background-color: #493b32;
    color: white;
}

/* JavaScript Book Cards */
#product-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.book-card {
    background-color: white;
    color: #493b32;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
    transition: transform 0.3s;
}

.book-card:hover {
    transform: translateY(-5px);
}

.book-card img {
    width: 100%;
    border-radius: 8px;
}

#back-to-top {
    position: fixed;
    bottom: 20px;
    right: 20px;
}

#name-error,
#email-error,
#message-error {
    color: red;
    display: block;
}

@media screen and (max-width: 600px) {
    #product-container {
        grid-template-columns: 1fr;
    }
}