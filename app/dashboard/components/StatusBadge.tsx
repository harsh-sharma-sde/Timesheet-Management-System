interface Props {
  status: string;
}

export default function StatusBadge({ status }: Props) {
  const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full inline-block";

  switch (status.toUpperCase()) {
    case "COMPLETED":
      return (
        <span className={`${baseClasses} bg-green-100 text-green-800`}>
          COMPLETED
        </span>
      );
    case "INCOMPLETE":
      return (
        <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>
          INCOMPLETE
        </span>
      );
    case "MISSING":
      return (
        <span className={`${baseClasses} bg-red-100 text-red-800`}>
          MISSING
        </span>
      );
    default:
      return (
        <span className={`${baseClasses} bg-gray-100 text-gray-800`}>
          {status.toUpperCase()}
        </span>
      );
  }
}