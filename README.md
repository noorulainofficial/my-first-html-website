<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Noorul Ain | Portfolio</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background: #0d1117;
            color: white;
            font-family: Arial, sans-serif;
            line-height: 1.6;
        }

        header {
            background: #161b22;
            padding: 20px;
            text-align: center;
            border-bottom: 1px solid #30363d;
        }

        header h1 {
            color: #58a6ff;
            font-size: 32px;
        }

        nav {
            margin-top: 12px;
        }

        nav a {
            color: white;
            text-decoration: none;
            margin: 10px;
        }

        nav a:hover {
            color: #58a6ff;
        }

        .hero {
            text-align: center;
            padding: 80px 20px;
        }

        .hero h2 {
            font-size: 38px;
            color: #58a6ff;
            margin-bottom: 10px;
        }

        .hero p {
            color: #c9d1d9;
            font-size: 18px;
        }

        .btn {
            display: inline-block;
            margin-top: 25px;
            padding: 12px 25px;
            background: #2386e8;
            color: white;
            text-decoration: none;
            border-radius: 8px;
        }

        section {
            padding: 45px 20px;
            max-width: 850px;
            margin: auto;
            text-align: center;
        }

        section h2 {
            color: #58a6ff;
            margin-bottom: 20px;
        }

        section p {
            color: #c9d1d9;
        }

        .skills {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 15px;
        }

        .skill {
            background: #161b22;
            border: 1px solid #30363d;
            padding: 18px 30px;
            border-radius: 10px;
            color: #58a6ff;
            font-weight: bold;
        }

        footer {
            background: #161b22;
            padding: 25px;
            text-align: center;
            color: #8b949e;
            margin-top: 40px;
        }
    </style>
</head>

<body>

    <header>
        <h1>Noorul Ain 🖤</h1>

        <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>

    <div class="hero" id="home">
        <h2>Hello, I'm Noorul Ain!</h2>

        <p>Student | Programmer | Future Developer</p>

        <p>Welcome to my personal website.</p>

        <a href="#about" class="btn">Explore My Profile</a>
    </div>

    <section id="about">
        <h2>About Me 👩‍💻</h2>

        <p>
            I'm Noorul Ain, a student passionate about
            programming and technology.
            I love learning new things and creating
            beautiful websites.
        </p>
    </section>

    <section id="skills">
        <h2>My Skills ⚡</h2>

        <div class="skills">
            <div class="skill">C++</div>
            <div class="skill">HTML5</div>
            <div class="skill">CSS3</div>
        </div>
    </section>

    <section id="contact">
        <h2>Contact Me 📩</h2>

        <p>Thank you for visiting my website!</p>

        <p>Keep Learning | Keep Coding | Keep Growing 🚀</p>
    </section>

    <footer>
        <p>© 2026 Noorul Ain | Made with 🖤</p>
    </footer>

</body>
</html>
