import debounce from '@utils/debounce'
import Debug from '@utils/debug'

export default class State {
  static #key = 'state'
  static instance = new State()

  #save(state) {
    if (Debug.enabled) return
    this.#saveLocal(state)
  }

  save = debounce(this.#save.bind(this), 1000)

  load = this.#loadLocal.bind(this)

  async sync() {
    // Network sync removed. Progress is saved locally only.
    return
  }

  #saveLocal(state) {
    localStorage.setItem(State.#key, btoa(JSON.stringify(state)))
  }

  #loadLocal() {
    const state = localStorage.getItem(State.#key)
    if (state) return JSON.parse(atob(state))
  }
}
