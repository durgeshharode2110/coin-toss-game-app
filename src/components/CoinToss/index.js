import {Component} from 'react'

import './index.css'

class CoinToss extends Component {
  state = {
    totalTossCount: 0,
    headsCount: 0,
    tailsCount: 0,
    tossImageUrl: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
  }

  updateToss = () => {
    const randomNum = Math.random()
    const isHead = randomNum < 0.5
    console.log(randomNum)
    this.setState(prevState => ({
      totalTossCount: prevState.totalTossCount + 1,
      headsCount: isHead ? prevState.headsCount + 1 : prevState.headsCount,
      tailsCount: !isHead ? prevState.tailsCount + 1 : prevState.tailsCount,
      tossImageUrl: isHead
        ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/tails-img.png',
    }))
  }

  render() {
    const {totalTossCount, headsCount, tailsCount, tossImageUrl} = this.state
    return (
      <div className="coin-toss-bg">
        <div className="game-card">
          <h1 className="toss-heading">Coin Toss Game</h1>
          <p className="toss-desc">Heads (or) Tails</p>
          <img src={tossImageUrl} alt="toss result" className="toss-image" />
          <button type="button" className="toss-btn" onClick={this.updateToss}>
            Toss Coin
          </button>
          <div className="toss-count-container">
            <p className="toss-detail">{`Total: ${totalTossCount}`}</p>
            <p className="toss-detail">{`Heads: ${headsCount}`}</p>
            <p className="toss-detail">{`Tails: ${tailsCount}`}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
