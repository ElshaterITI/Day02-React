import CounterCard from "./CounterCard";
import NoteCard from "./NoteCard";
import TimerCard from "./TimerCard";

export default function Dashboard() {
    return (
        <>
            <CounterCard></CounterCard>
            <TimerCard></TimerCard>
            <NoteCard></NoteCard>
        </>
    );
}
