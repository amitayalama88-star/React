import React, { useState } from 'react';

let Showmessage = () => {

    let [isVisible, setIsVisible] = useState(true);


    let Visibility = () => {
        setIsVisible(!isVisible);
    };

    return (
        <div>

            <button onClick={Visibility}>{isVisible ? 'Show Message' : 'Hide Message'}</button>

            {!isVisible && (
                <h1>Welcome to react!</h1>
            )}
        </div>
    );
};

export default Showmessage;