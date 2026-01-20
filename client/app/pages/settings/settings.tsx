import TextButton from "~/components/TextButton";
import TextField from "~/components/TextField";
import { useLoading } from "~/features/loading/loading";

export default function SettingsPage() {

    const { withLoading } = useLoading();

    return (
        <div className="flex-col items-center justify-center h-screen gap-4 w-screen">
            <TextField 
                title={"Testing..."} 
                placeholderText={"Type here!"} 
                type={"text"}
            />
            <div className="space-x-5"/>

            <TextButton
                text="Click me!"
                clickFunction={() => withLoading(async () => { await new Promise((r) => setTimeout(r, 1200)); })}
            />
        </div>
    )
}