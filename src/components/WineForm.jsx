// Practice without AI 

import { useState } from 'react';

function WineForm() {
    const [wineName, setWineName] = useState('');

    return (<div>
        <input
         type = "text"
        placeholder='Enter wine name'
        value={wineName}
        />
    </div>)
}

export default WineForm;

