// Practice without AI 

import { useState } from 'react';

function WineForm() {
const [wineName, setWineName] = useState('');
const [wineYear, setWineYear] = useState('');
const [wineType, setWineType] = useState('');
const [wineRegion, setWineRegion] = useState('');
const [wineRating, setWineRating] = useState('');
const [wineNotes, setWineNotes] = useState('');
const handleSubmit = (e) => {e.preventDefault(); console.log(wineName)};
// Handle form submission logic here}

    return (<div>
        <input
         type = "text"
        placeholder='Enter wine name'
        value={wineName}
        onChange={e => setWineName(e.target.value)}
        />
        <input
        type='number'
        placeholder = 'Enter wine year'
        value={wineYear}
        onChange={e => setWineYear(e.target.value)}/>
        
        <input
        type= 'text'
        placeholder = 'Enter wine type'
        value={wineType}
        onChange={e => setWineType(e.target.value)}
        />

        <input 
        type='text'
        placeholder='Enter wine region'
        value={wineRegion}
        onChange={e=> setWineRegion(e.target.value)}/>
   
   <input 
        type='text'
        placeholder='Enter wine rating'
        value={wineRating}
        onChange={e=> setWineRating(e.target.value)}/>

        <input 
        type='text'
        placeholder='Enter wine notes'
        value={wineNotes}
        onChange={e=> setWineNotes(e.target.value)}/>
   
   <button onClick={handleSubmit}>Add Wine</button>
    </div>)
}

export default WineForm;

