import SlideIn from '@/components/animation/SlideIn';
import { Layers } from 'lucide-react';

type IDivision = {
    id: string;
    title: string;
    description: string;
}

export default function DivisionItem({ division }: { division: IDivision }) {
    return (
        <SlideIn
            direction="up"
            className="flex flex-col mb-6 lg:items-start items-center p-4 border-2 border-primary/20 rounded-lg bg-white shadow-md hover:shadow-lg">
            <div className="flex items-center mb-3">
                <div className=" inline-flex items-center justify-center rounded-full text-primary">
                    <Layers />
                </div>
                <h3 className=" title-font font-bold ml-3 text-xl text-primary">{division.title}</h3>
            </div>
            <div className="grow lg:text-left text-center">

                <p className="leading-relaxed text-base text-gray-600">{division.description}</p>
            </div>
        </SlideIn>
    )
}
