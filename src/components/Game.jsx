import React, { useState } from "react";
import Button from "./Button";
import Entity from "./Entity";
import Log from "./Log";
import GameOver from "./GameOver";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const maxHealth = 100;
  const [heroHealth, setHeroHealth] = useState(maxHealth);
  const [monsterHealth, setMonsterHealth] = useState(maxHealth);
  const [numberOfAttack, setNumberOfAttack] = useState(0);
  const [logs, setLogs] = useState([]);
 
  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  const handleAttack = (isSpecial = false) => {
    let heroAttack;

    if(isSpecial){
      heroAttack = getRandomValue(8, 25);
      setNumberOfAttack(0);
    } else {
      heroAttack = getRandomValue(5, 12);
      setNumberOfAttack(prev => prev + 1);
    }
    let monsterAttack = getRandomValue(5, 12);
    if(heroAttack > monsterHealth){
      heroAttack = monsterHealth;
    }
    if(monsterAttack > heroHealth){
      monsterAttack = heroHealth;
    }
    setMonsterHealth(prev => prev - heroAttack);
    setHeroHealth(prev => prev - monsterAttack);
    const heroTakeDamageLog = createLogAttack(true, monsterAttack);
    const monsterTakeDamageLog = createLogAttack(false, heroAttack);
    setLogs(prev => [...prev, heroTakeDamageLog, monsterTakeDamageLog]);
  }

  const handleHeal = () => {
    let heroHeal = getRandomValue(8, 15);
    let monsterAttack = getRandomValue(5, 12);
    if(monsterAttack > heroHealth + heroHeal){
      monsterAttack = heroHealth + heroHeal;
      setHeroHealth(0);
    } else 
    if(heroHeal + heroHealth - monsterAttack > maxHealth){
      heroHeal = monsterAttack + (maxHealth - heroHealth);
      setHeroHealth(maxHealth);
    } else {
      setHeroHealth(prev => prev - monsterAttack + heroHeal);
    }
    const heroTakeDamageLog = createLogAttack(true, monsterAttack);
    const heroHealLog = createLogHeal(heroHeal);
    setLogs(prev => [...prev, heroTakeDamageLog, heroHealLog]);
  }

  const handleKillYourself = () => {
    setHeroHealth(0);
  }

  const handleNewGame = () => {
    setMonsterHealth(maxHealth);
    setHeroHealth(maxHealth);
    setNumberOfAttack(0);
    setLogs([]);
  }

  const isGameOver = () => {
    return (heroHealth == 0 || monsterHealth == 0);
  }
  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (<>
      <Entity name="Monster" health={monsterHealth} maxHealth={maxHealth}></Entity>
      <Entity name="Your" health={heroHealth} maxHealth={maxHealth}></Entity>
      <section id="control" className="container">
        <Button onClick={() => handleAttack()} disabled={isGameOver()}>ATTACK</Button>
        <Button onClick={() => handleAttack(true)} disabled={numberOfAttack < 3 || isGameOver()}>SPECIAL</Button>
        <Button onClick={handleHeal} disabled={isGameOver()}>HEAL</Button>
        <Button onClick={handleKillYourself} disabled={isGameOver()}>KILL YOURSELF</Button>
      </section>
      <section>
          {(heroHealth == 0 || monsterHealth == 0) &&
            <GameOver heroHealth={heroHealth} monsterHealth={monsterHealth} onClick={handleNewGame}></GameOver>
          }
          {(heroHealth > 0 && monsterHealth > 0) &&
            <Log logs={logs}></Log>
            }
      </section>
  </>);
}

export default Game;
