export const Loading = () => (
	<div className="flex items-center justify-center p-8">
		<div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500" />
		<span className="ml-3 text-gray-600">Carregando...</span>
	</div>
);
