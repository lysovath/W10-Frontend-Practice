import Button from "./Button";

const GameOver = ({heroHealth, monsterHealth, onClick}) => {
    return (
        <section className="container">
            <h2>Game Over!</h2>
            <h3>{(heroHealth == 0 && monsterHealth == 0) ? "It's a draw" : (heroHealth == 0) ? "You Lose!" : "You Won!"  }</h3>
            <Button onClick={onClick}>New Game</Button>
        </section>        
    );
}

export default GameOver;