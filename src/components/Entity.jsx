


const Entity = ({name, health, maxHealth}) => {
    const getHealthLength = (health) => {
      return `${health*100/maxHealth}%`
    }
    const getHealthColor = (health) => {
      return `rgb(${255 - (health/maxHealth)*255}, ${(health/maxHealth)*255}, 0)`
    }
    return (
        <section className="container">
        <h2>{name} Health</h2>
        <div className="healthbar">
            <div style={{width: getHealthLength(health), backgroundColor: getHealthColor(health)}} className="healthbar__value"></div>
        </div>
        </section>
    );
}

export default Entity;