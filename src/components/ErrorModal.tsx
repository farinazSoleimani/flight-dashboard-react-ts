interface Props {
  message: string;
  open: boolean;
  onClose: () => void;
}

export default function ErrorModal({
  message,
  open,
  onClose,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white p-6 rounded-lg w-80">

        <h2 className="font-bold text-lg mb-3">
          Error
        </h2>

        <p>{message}</p>

        <button
          onClick={onClose}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
        >
          OK
        </button>
      </div>
    </div>
  );
}