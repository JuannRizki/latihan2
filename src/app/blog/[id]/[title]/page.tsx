interface BlogProps {
  params: {
    id: string;
  };
}

export default function BlogDetail({ params }: BlogProps) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Detail Blog dengan ID: {params.id}
      </h1>
      <p className="mt-4 text-gray-700 dark:text-gray-300">
        Ini adalah halaman detail untuk blog dengan ID <span className="font-semibold">{params.id}</span>.
      </p>
    </div>
  );
}