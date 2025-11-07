import React, { Component } from 'react';

// 1. Définir un type pour les props (ici vide car pas de props)
interface CounterProps {}

// 2. Définir un type pour le state
interface CounterState {
  count: number;
}

// 3. Typage de la classe avec les génériques <Props, State>
class Counter extends Component<CounterProps, CounterState> {
  // 4. Initialiser le state avec le type défini
  state: CounterState = {
    count: 0,
  };

  // 5. Méthode pour incrémenter, typer explicitement (void car pas de retour)
  increment = (): void => {
    // 6. Mise à jour du state avec setState en utilisant prevState (meilleur pattern)
    this.setState((prevState: CounterState) => ({ count: prevState.count + 1 }));
  };

  // 7. render reste similaire, TS comprend bien JSX
  render() {
    return (
      <div>
        <p>Nombre : {this.state.count}</p>
        <button onClick={this.increment}>Incrémenter</button>
      </div>
    );
  }
}

export default Counter;