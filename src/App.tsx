import { Component, useEffect, type ReactNode } from 'react'
import { HelpModal, SettingsModal } from './components/Panels'
import { sfx } from './lib/audio'
import { BattleScreen } from './screens/BattleScreen'
import { MapScreen } from './screens/MapScreen'
import { PetScreen } from './screens/PetScreen'
import { StageScreen } from './screens/StageScreen'
import { TitleScreen } from './screens/TitleScreen'
import { WordBook } from './screens/WordBook'
import { GameProvider, useGame } from './state'

class Guard extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false }
  static getDerivedStateFromError() {
    return { bad: true }
  }
  render() {
    if (this.state.bad) {
      return (
        <div className="grid min-h-dvh place-items-center p-6 text-center">
          <button type="button" className="btn-chunky bg-[#ffd447]" onClick={() => window.location.reload()}>
            点我重新开始
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function Shell() {
  const game = useGame()
  useEffect(() => {
    const prime = () => sfx.prime()
    window.addEventListener('pointerdown', prime, { once: true })
    return () => window.removeEventListener('pointerdown', prime)
  }, [])
  return (
    <>
      {game.screen.name === 'title' && <TitleScreen />}
      {game.screen.name === 'map' && <MapScreen />}
      {game.screen.name === 'stages' && <StageScreen level={game.screen.level} />}
      {game.screen.name === 'battle' && <BattleScreen stageId={game.screen.stageId} />}
      {game.screen.name === 'book' && <WordBook />}
      {game.screen.name === 'pet' && <PetScreen />}
      {game.settingsOpen ? <SettingsModal /> : null}
      {game.helpOpen ? <HelpModal /> : null}
    </>
  )
}

export default function App() {
  return (
    <Guard>
      <GameProvider>
        <Shell />
      </GameProvider>
    </Guard>
  )
}
