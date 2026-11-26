import React, {Component} from "react";

export default class Footer extends Component {
    render() {
        return (
            <footer className="flex flex-row 
                justify-around items-center bg-indigo-900 text-white font-extrabold">
                <p>&copy; {new Date().getFullYear()}
                    RoboQuiz. All rights reserved.</p>
            </footer>
        );
    }
}