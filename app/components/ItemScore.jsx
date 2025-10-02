import Image from "next/image";


export default function ItemScore({category, image, score, color}){
    return(
        <div className={`flex justify-between mt-4 px-4 py-2 rounded-lg ${color}`}>
            <div className="flex gap-2">
                <Image
                    src={`${image}`}
                    alt="reaction"
                    width={20}
                    height={20}
                />
                <p className={`font-semibold`}> {category} </p>
            </div>

            <div className="flex gap-2">
                <p className="font-bold text-black">{score}</p>
                <p className="text-black">/</p>
                <p className="text-gray-400 font-semibold"> 100</p>
            </div>


        </div>
    )
}