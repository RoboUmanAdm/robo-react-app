import React, {Component} from "react";

export class StartQuiz extends Component {
    render() {
      return(
        <div className="flex flex-col justify-center items-center gap-4 py-4">
          <h1 className="text-3xl font-bold">{this.props.name}</h1>
          <p>{this.props.description}</p>
          <button className="bg-amber-500 px-4 
          py-2 rounded-md font-extrabold hover:bg-amber-700 transition-all" 
          onClick={() => this.props.startQuiz()}
          >
            Start!
          </button>
        </div>
      )
    }
}

export default StartQuiz;