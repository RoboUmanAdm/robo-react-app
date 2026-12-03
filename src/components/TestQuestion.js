import React, {Component} from "react";
export class TestQuestion extends Component {
    constructor(props) {
        super(props);
        this.addAnswer = this.addAnswer.bind(this);
        this.state = {
            userAnswers: [],
        };
    }
    
    addAnswer(e) {
        this.setState((prev) =>{
            prev.userAnswers[this.props.questionId-1] = e.target.value;
            return prev;
        });
    }

    componentDidUpdate(prevProps) {
        if (prevProps.questionId !== this.props.questionId) {
            document.querySelectorAll(".form-check input").forEach((input) => {
                input.checked = this.state.userAnswers[this.props.questionId - 1] === input.value;
            });
        }
    }

    render() {
        return (
            <section 
                className="flex flex-col w-1/2 
                my-10 bg-gray-300 rounded-xl p-4" 
                aria-labelledby={`question-title-${this.props.questionId}`}
            >
                <div className="flex flex-col justify-between items-center gap-2">
                    <progress
                      value={this.state.userAnswers.length}  
                      max={this.props.count}
                      className="w-full"
                    ></progress>
                    <div className="w-full flex flex-row justify-between items-center">
                            <button 
                            className="bg-slate-500 px-2 py-1 rounded-xl text-white font-bold hover:bg-slate-700 transition-all"
                            onClick={()=> this.props.previousQuestion()}
                        >
                            Previous
                        </button>
                        <button 
                            className="bg-slate-500 px-2 py-1 rounded-xl text-white font-bold hover:bg-slate-700 transition-all"
                            onClick={()=> this.props.nextQuestion()}
                        >
                            Next
                        </button>
                    </div>
                </div>
                <h2 className="text-center font-extrabold text-2xl" id={`question-title-${this.props.questionId}`}>
                    Question #{this.props.questionId}: {this.props.questionText}
                </h2>
                <ul className="">
                    {this.props.answers.map((answer, index) => (
                        <li className="my-1" key={index}>
                            <input
                                type="radio"
                                id={`question-${this.props.questionId}-answer-${index + 1}`}
                                name={`question-${this.props.questionId}`}
                                value={answer}
                                className="mr-2 accent-violet-800"
                                onChange={this.addAnswer}
                            />
                            <label htmlFor={`question-${this.props.questionId}-answer-${index + 1}`}>{answer}</label>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-row justify-between items-end">
                    <button className="text-right w-fit bg-red-500 px-2 py-1 rounded-xl text-white font-bold hover:bg-red-700 transition-all" type="button" onClick={()=> this.props.stopQuiz()}>Stop Quiz</button>
                    <button className="text-right w-fit bg-slate-500 px-2 py-1 rounded-xl text-white font-bold hover:bg-slate-700 transition-all" type="button">Submit answer</button>
                </div>
                </section>
        );
    }
}
export default TestQuestion;