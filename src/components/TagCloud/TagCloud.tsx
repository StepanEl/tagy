import { useState } from "react";
import './TagCloud.css'
import { Tag, type TagProps } from "../Tag/Tag";




export function TagCloud() {
    const [tags, setTags] = useState<TagProps[]>
        ([
            { name: 'Workout Gear', color: 'orange' },
            { name: 'Digital Artr', color: 'orange' },
            { name: 'Replacement', color: 'blue' },
            { name: 'Aria', color: 'blue' },
            { name: 'Fitness', color: 'blue' }]);

    const [newTag, setNewTag] = useState<string>('')
    const [newColor, setNewColor] = useState<string>('orange')

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setTags([...tags, { name: newTag, color: newColor }])
        setNewTag('');
    }
    const handleClear = () => {
        setTags(tags.slice(1))
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor='newTag'>
                    New Tag
                    <input
                        id='newTag'
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                    />
                </label>
                <label htmlFor='color'>
                    Chooose color
                    <select
                        id='color'
                        value={newColor}
                        onChange={(e) => setNewColor(e.target.value)}
                    >
                        <option value="orange">Orange</option>
                        <option value="blue">Blue</option>
                    </select>
                </label>
                <button type='submit'>Insert</button>
            </form>

            <div className="tag-cloud">
                <h2>☁️tag cloud</h2>
                <div className="tags">
                    {tags.map((tag, index) => (
                        <Tag key={index} name={tag.name} color={tag.color}/>
                    ))}
                </div>
                <button className='clear-button' onClick={handleClear}>Clear</button>
            </div>
        </>
    );
}