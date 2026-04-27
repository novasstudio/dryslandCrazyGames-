import Button from './button'
import Text from './text'
import Toggle from './toggle'

export default class UI {
  static startButton = new Button('#start')
  static settingsButton = new Button('#settings')

  static backButton = new Button('#back')
  static nextButton = new Button('#next')

  static menuButton = new Button('#menu')
  static soundsToggle = new Toggle('#sounds')
  static loopToggle = new Toggle('#loop')
  static ambienceToggle = new Toggle('#ambience')
  static fullscreenToggle = new Toggle('#fullscreen')
  static hintButton = new Button('#hint')
  static levelText = new Text('#level')
  static tutorialText = new Text('#tutorial')
}
