import { InitProvider } from './providers/initProvider';
import { RouterProvider } from './providers/routerProvider';
import { StoreProvider } from './providers/storeProvider';

function App() {
	return (
		<StoreProvider>
			<InitProvider>
				<RouterProvider />
			</InitProvider>
		</StoreProvider>
	)
}

export default App;
