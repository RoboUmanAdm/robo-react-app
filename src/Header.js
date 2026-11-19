import React, {Component} from "react";

export default class Header extends Component {
    render() {
        return (
            <header>
                <div className="flex flex-row 
                justify-around items-center bg-indigo-900">
                    <img
                        className="h-40 rounded-3xl py-4"
                        src={`${process.env.PUBLIC_URL}/image/Header_image.jpg`}
                        alt="RoboQuiz logo"
                    />
                    <h1 className="text-white font-extrabold
                        text-5xl hover:text-gray-200 hover:scale-110 transition-all">
                        RoboQuiz
                    </h1>
                </div>
            </header>
        );
    }
}
