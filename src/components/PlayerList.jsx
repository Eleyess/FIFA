import players from '../data/players'
import Player from './Player'

const PlayerList = () => {
    //console.log(players)
  return (
    <div>
        <h2>List des joueurs</h2>
        <div style={{ display: "flex" , justifyContent:"space-around", gap:"50px", marginTop:"100px"}}>
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
    </div>
    </div>
  )
}


export default PlayerList
