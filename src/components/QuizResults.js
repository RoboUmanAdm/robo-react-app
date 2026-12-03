import React, {Component} from "react";

export class QuizResults extends Component {
    render() {
        return(
            <div>
              <h2>{this.props.quizName} Results</h2>
              <p>{this.props.result}/{this.props.count}</p>
              <button onClick={this.props.tryAgain}>Try Again</button>
            </div>
        )
    }
}

export default QuizResults;