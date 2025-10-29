import './Tag.css'

export interface TagProps {
    name: string;
    color: string;
}

export function Tag({ color, name }: TagProps) {

    return (
        <span
            className={`tag tag-${color}`}
        >
            {name}
        </span>
    )
}