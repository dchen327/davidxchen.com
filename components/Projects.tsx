import Project, { ProjectInfo } from "./Project";
import Divider from "./Divider";
import Heading from "./Heading";
import styles from "../styles/Projects.module.scss";
import ambientLightColorAdjusterImage from "../public/images/ambient-light-color-adjuster.png";
import arduinoCarImage from "../public/images/arduino-car.jpg";
import autologinImage from "../public/images/autologin.png";
import backgammonImage from "../public/images/backgammon.png";
import cartpoleImage from "../public/images/cartpole.png";
import codenamesImage from "../public/images/codenames.png";
import dataOpenLogoImage from "../public/images/data-open-logo.jpg";
import edutoolsImage from "../public/images/edutools.png";
import isolaGameImage from "../public/images/isola-game.png";
import mahjongImage from "../public/images/mahjong.png";
import math24Image from "../public/images/math24.png";
import minesweeperZenImage from "../public/images/minesweeper-zen.png";
import miniGolfImage from "../public/images/mini-golf.png";
import nonogramSolverImage from "../public/images/nonogram-solver.png";
import pingmoteImage from "../public/images/pingmote.png";
import poolAgentImage from "../public/images/pool_agent.png";
import ruzzleSolverImage from "../public/images/ruzzle-solver.png";
import sketchfulDemoImage from "../public/images/sketchful_demo.png";
import slashgenImage from "../public/images/slashgen.png";
import sunriseAlarmImage from "../public/images/sunrise-alarm.jpg";
import tractorImage from "../public/images/tractor.png";
import wordscapesImage from "../public/images/wordscapes.png";

const projects: Record<string, ProjectInfo> = {
  MiniGolf: {
    title: "Mini Golf",
    image: miniGolfImage,
    excerpt:
      "A hole-in-one puzzle game: picture the shot, take it, and watch it come true. Over 200 holes with cannons, magnets, ice and moving bridges, found by a level generator and shot analyzer running on a custom physics engine.",
    sourceCode: "https://github.com/dchen327/mini-golf",
    demo: "https://mini-golf-zen.vercel.app",
  },
  MinesweeperZen: {
    title: "Minesweeper Zen",
    image: minesweeperZenImage,
    excerpt:
      "Minesweeper you can always solve by logic, no guessing. A solver checks every board as it's generated, and also powers step-by-step hints and a training mode for learning patterns.",
    sourceCode: "https://github.com/dchen327/minesweeper-zen",
    demo: "https://minesweeper-zen.vercel.app",
  },
  Math24: {
    title: "Math 24",
    image: math24Image,
    excerpt:
      "The classic card game: combine four numbers to make 24. An installable web app with difficulty levels, hints, a tabletop mode for playing with friends, and offline support for flights.",
    sourceCode: "https://github.com/dchen327/24-game",
    demo: "https://math24.vercel.app",
  },
  Mahjong: {
    title: "MCR Mahjong",
    image: mahjongImage,
    excerpt:
      "Chinese Official mahjong against three bots, with an advice panel that suggests throws and hands to aim for, plus a trainer for practicing decisions. The scoring engine is checked against about 129,000 scored hands.",
  },
  Ruzzle: {
    title: "Ruzzle Solver",
    image: ruzzleSolverImage,
    excerpt:
      "Designed a program to play Ruzzle, a mobile word finding game in a 4x4 grid. Utilized optical character recognition, custom trained models, graph theory, and Android automation.",
    sourceCode: "https://github.com/dchen327/ruzzle-solver",
  },
  Arduino: {
    title: "Arduino Obstacle Avoider",
    image: arduinoCarImage,
    excerpt:
      "My first dabble into the world of robotics, this Arduino car uses an ultrasonic sensor to avoid bumping into obstacles. Later, I used ROS models for simulation in Gazebo to optimize path following.",
    sourceCode: "https://github.com/dchen327/Arduino-Obstacle-Avoiding-Car",
  },
  Isola: {
    title: "Isola Game",
    image: isolaGameImage,
    excerpt:
      "An easy to learn 2 player turn-based game, Isola involves players moving and destroying blocks in an attempt to isolate the opposing player. After learning about the minimax algorithm in Stanford CS221 (Intro to AI), I decided to implement it in a more difficult setting, since Isola requires 2 moves per turn rather than per alternating moves.",
    sourceCode: "https://github.com/dchen327/isola-game",
  },
  Ambient: {
    title: "Ambient Light Color Adjuster",
    image: ambientLightColorAdjusterImage,
    excerpt:
      "After purchasing a color changing lightbulb to use as a sunrise simulator alarm clock, I decided to have some fun with adjusting ambient light to match a game's dominant color.",
    sourceCode: "https://github.com/dchen327/ambient-light-color-adjuster",
  },
  CartPole: {
    title: "CartPole RL",
    image: cartpoleImage,
    excerpt:
      "After learning about Reinforcement Learning in Stanford CS221 (blackjack HW), I applied vanilla Q-learning with epsilon-greedy to OpenAI Gym's CartPole problem. I was able to meet the criterion for solving the problem without any advanced methods such as Deep Q Networks or Policy Gradient.",
    sourceCode: "https://github.com/dchen327/cartpole-rl",
  },
  Codenames: {
    title: "Codenames",
    image: codenamesImage,
    excerpt:
      "A simple application of Stanford GloVe word vectors to the game codenames, where a spymaster attempts to give a clue to hint at certain words, while avoiding others.",
    sourceCode: "https://github.com/dchen327/codenames",
  },
  SunriseAlarm: {
    image: sunriseAlarmImage,
    title: "Sunrise Alarm",
    excerpt:
      "We always feel more refreshed waking up to the sunrise on weekends without a blaring alarm clock. This Android tasker script uses an adjustable light to simulate the sunrise, as well as the sunset before sleep. REM sleep cycles are considered for alarm times.",
    sourceCode:
      "https://taskernet.com/shares/?user=AS35m8nIi33jowYY%2F6X7N9Hf12XdqPGnFaDesuuxyUyrP8D8vG9h3CanL1otRjwH2n7Lxo1AmA%3D%3D&id=Profile%3AAlarm",
  },
  Nonogram: {
    image: nonogramSolverImage,
    title: "Nonogram Solver",
    excerpt:
      "With Selenium and bit operations, this fully solves nonogram visual logic puzzles.",
    sourceCode: "https://github.com/dchen327/nonogram-solver",
  },
  Pictionary: {
    image: sketchfulDemoImage,
    title: "Pictionary AutoDraw",
    excerpt:
      "With image preprocessing, color matching, brush size optimization for resolution, and PyAutoGui, AutoDraw takes images and turns them into beautiful art on a canvas.",
    sourceCode: "https://github.com/dchen327/pictionary-autodraw",
  },
  pingmote: {
    image: pingmoteImage,
    title: "pingmote (Poor Man's Discord Nitro)",
    excerpt:
      "Developed hotkey triggered cross-platform global emote picker to create and quickly insert custom images and gifs.",
    sourceCode: "https://github.com/dchen327/pingmote",
  },
  RedditUsernameGenerator: {
    image: slashgenImage,
    title: "Reddit Username Generator",
    excerpt:
      "Trained LSTMs and GRUs on 400,000 Reddit usernames for text generation, then integrated into React through TensorFlow.js and Flask.",
    sourceCode: "https://github.com/dchen327/reddit-username-generator",
  },
  Backgammon: {
    image: backgammonImage,
    title: "Backgammon Dashboard",
    excerpt:
      "Developed website for rapid iteration regression testing to create optimal, memorable backgammon strategies based on game state.",
  },
  EduTools: {
    image: edutoolsImage,
    title: "EduTools",
    excerpt:
      "Winner of HackPHS 2020: With the worsening global pandemic, online learning has severely magnified inequality for students with limited access to technology. EduTools makes traditional online learning accessible without the need for internet access: all you need is a basic phone.",
    sourceCode: "https://github.com/dchen327/EduTools",
  },
  AutoLogin: {
    image: autologinImage,
    title: "AutoLogin",
    excerpt:
      "A Chrome extension for automatically signing into websites with saved passwords—saves time clicking and waiting for login buttons, especially on websites with multi-step logins.",
    sourceCode: "https://github.com/dchen327/AutoLogin",
  },
  Tractor: {
    title: "Tractor 双升",
    image: tractorImage,
    excerpt:
      "The Chinese trick-taking card game for four or five players, against bots or with friends at online tables. Bot games work offline, in English or Mandarin, and the Expert bot runs a neural network from the open-source Shengji-Bot right in the browser.",
    demo: "https://tractor.dchen327.workers.dev",
  },
  CitadelDataOpen: {
    image: dataOpenLogoImage,
    title: "Citadel Data Open",
    excerpt:
      "Winner of 2022 Citadel Data Open Championship ($100,000 prize): regression on college data to identify important features predicting pay and loan amounts.",
  },
  Wordscapes: {
    image: wordscapesImage,
    title: "Wordscapes++",
    excerpt:
      "Progressive web app clone of Wordscapes, a popular word finding game—additional features and higher difficulty.",
    sourceCode: "https://github.com/dchen327/wordscapes",
    demo: "https://wordscapes.vercel.app",
  },
  "8-Ball Pool Agent": {
    image: poolAgentImage,
    title: "8-Ball Pool Agent",
    excerpt:
      "Computer Vision agent for Miniclip 8-Ball Pool: uses OpenCV and PyTorch to detect the table and balls, and calculate the best shot. PyAutoGUI automation actually plays the game on an Android phone projected to a computer screen.",
    sourceCode: "https://github.com/dchen327/CS153-Pool-Agent",
  },
};

const featured = [
  "MiniGolf",
  "MinesweeperZen",
  "Math24",
  "Mahjong",
  "Tractor",
  "CitadelDataOpen",
  "8-Ball Pool Agent",
  "Wordscapes",
  "pingmote",
];

const earlier = [
  "Ruzzle",
  "Backgammon",
  "RedditUsernameGenerator",
  "Isola",
  "Arduino",
  "AutoLogin",
  "CartPole",
  "EduTools",
  "SunriseAlarm",
  "Codenames",
  "Ambient",
  "Pictionary",
  "Nonogram",
];

function ProjectGrid({ names }: { names: string[] }) {
  return (
    <div className={styles.grid}>
      {names.map((name) => (
        <Project {...projects[name]} key={name} />
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="Projects"
      className="section"
      style={{ backgroundColor: "#F9F7F5" }}
    >
      <Heading text="Projects" />
      <Divider />
      <div className="container">
        <ProjectGrid names={featured} />
        <details className={styles.earlier}>
          <summary>Earlier projects ({earlier.length})</summary>
          <ProjectGrid names={earlier} />
        </details>
      </div>
    </section>
  );
}
