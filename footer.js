const footer = `
<footer class="footer footer-modern">
    <div class="container footer-modern-grid">

        <div class="footer-brand">
            <div class="footer-logo">NP</div>
            <p>
                Building clean, modern and user-focused web experiences.
            </p>
        </div>

        <div class="footer-col">
            <h4>Pages</h4>
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="skill.html">Skills</a>
            <a href="project.html">Projects</a>
            <a href="experience.html">Experience</a>
            <a href="contact.html">Contact</a>
        </div>

        <div class="footer-col">
            <h4>Technologies</h4>
            <p>HTML / CSS</p>
            <p>JavaScript</p>
            <p>Responsive Design</p>
            <p>UI Structure</p>
        </div>

        <div class="footer-col">
            <h4>Get in touch</h4>
            <a href="mailto:npetkuns@gmail.com">Email</a>
            <a href="https://t.me/legion_np" target="_blank">Telegram</a>
            <a href="https://github.com/Akro38" target="_blank">GitHub</a>
        </div>

        <div class="footer-news">
            <h4>Let’s stay in touch</h4>
            <p>Get updates on new projects and ideas.</p>

            <form class="footer-subscribe">
                <input type="email" placeholder="your@email.com">
                <button type="button">→</button>
            </form>
        </div>

    </div>

    <div class="container footer-modern-bottom">
        <p>© 2026 Nikita Petkuns. All rights reserved.</p>

        <div class="footer-socials">
    <a href="https://github.com/Akro38" target="_blank">
        <img src="icons.github.png" alt="GitHub">
    </a>

    <a href="https://t.me/legion_np" target="_blank">
        <img src="icons.telegram.png" alt="Telegram">
    </a>

    <a href="mailto:npetkuns@gmail.com">
        <img src="icons.mail.png" alt="Email">
    </a>
</div>
    </div>
</footer>
`;

const placeholder = document.getElementById("footer-placeholder");

if (placeholder) {
    placeholder.innerHTML = footer;
}