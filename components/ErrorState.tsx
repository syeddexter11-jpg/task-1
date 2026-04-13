export default function ErrorState({ message }: { message: string }) {
  return <p className="p-6 text-red-500">{message}</p>;
}
