import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, Wifi, WifiOff } from 'lucide-react';

export function BackendStatusBanner() {
  const [isBackendAvailable, setIsBackendAvailable] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(true);
  const [errorDetails, setErrorDetails] = useState<string>('');

  useEffect(() => {
    checkBackendStatus();
  }, []);

  const checkBackendStatus = async () => {
    setIsChecking(true);
    setErrorDetails('');
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch('http://localhost:8080/api/restaurants', {
        signal: controller.signal,
        mode: 'cors',
      });
      
      clearTimeout(timeoutId);
      
      if (response.ok) {
        setIsBackendAvailable(true);
      } else {
        setIsBackendAvailable(false);
        setErrorDetails(`Server responded with status: ${response.status}`);
      }
    } catch (error: any) {
      setIsBackendAvailable(false);
      if (error.name === 'AbortError') {
        setErrorDetails('Connection timeout - Server took too long to respond');
      } else if (error.message?.includes('CORS')) {
        setErrorDetails('CORS error - Check @CrossOrigin annotation on your controllers');
      } else if (error.message?.includes('fetch')) {
        setErrorDetails('Cannot connect - Make sure Spring Boot is running on port 8080');
      } else {
        setErrorDetails(error.message || 'Unknown error');
      }
    } finally {
      setIsChecking(false);
    }
  };

  // Don't show banner if backend is connected
  if (isBackendAvailable === true) {
    return null;
  }

  // Don't show anything while checking
  if (isChecking) {
    return null;
  }

  return (
    <div className="bg-red-50 border-b border-red-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-start gap-3">
          <WifiOff className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-red-900">
                {errorDetails.includes('500') ? 'Backend Error' : 'Backend Not Connected'}
              </h3>
              <span className="text-xs bg-red-200 text-red-800 px-2 py-0.5 rounded-full">
                App Won't Work Without Backend
              </span>
            </div>
            
            {errorDetails && (
              <div className="text-sm text-red-800 mb-2 bg-red-100 px-3 py-2 rounded border border-red-300">
                <strong>Error:</strong> {errorDetails}
              </div>
            )}
            
            {errorDetails.includes('500') ? (
              <>
                <p className="text-sm text-red-800 mb-2">
                  ✅ Spring Boot is running, but returning errors (500 Internal Server Error)
                </p>
                
                <div className="text-sm text-red-800 space-y-2">
                  <p className="font-medium">Most likely causes:</p>
                  <div className="bg-white border border-red-200 rounded p-3 mb-2">
                    <p className="font-semibold text-red-800 mb-1">🗄️ Your database is empty!</p>
                    <p className="text-red-700">Add some test data to your database:</p>
                    <div className="mt-2 bg-neutral-50 p-2 rounded text-xs">
                      <code className="text-red-800">
                        INSERT INTO restaurants (name, location, rating) VALUES<br/>
                        (&apos;Pizza Palace&apos;, &apos;123 Main St&apos;, 4.5),<br/>
                        (&apos;Burger House&apos;, &apos;456 Oak Ave&apos;, 4.8);<br/><br/>
                        
                        INSERT INTO food_items (name, price, category, description) VALUES<br/>
                        (&apos;Margherita Pizza&apos;, 12.99, &apos;Pizza&apos;, &apos;Classic Italian pizza&apos;),<br/>
                        (&apos;Cheeseburger&apos;, 9.99, &apos;Burger&apos;, &apos;Juicy beef burger&apos;);
                      </code>
                    </div>
                  </div>
                  
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li><strong>Check Spring Boot console</strong> - Look for stack traces or SQL errors</li>
                    <li><strong>Verify database connection</strong> - Check application.properties</li>
                    <li><strong>Test endpoints manually:</strong>
                      <ul className="ml-6 mt-1 space-y-1">
                        <li>Open: <a href="http://localhost:8080/api/restaurants" target="_blank" rel="noreferrer" className="text-blue-600 underline">http://localhost:8080/api/restaurants</a></li>
                        <li>You should see JSON data, not an error page</li>
                      </ul>
                    </li>
                    <li>Make sure all tables exist (restaurants, food_items, users, etc.)</li>
                  </ol>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-red-800 mb-2 font-semibold">
                  ⚠️ This application requires Spring Boot backend to function. Please start your backend server.
                </p>
                
                <div className="text-sm text-red-800 space-y-1">
                  <p className="font-medium">Required steps:</p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Start Spring Boot: <code className="bg-red-100 px-1 rounded">./mvnw spring-boot:run</code></li>
                    <li>Check it&apos;s on port 8080 (look for &quot;Tomcat started on port(s): 8080&quot;)</li>
                    <li>
                      Add <code className="bg-red-100 px-1 rounded">@CrossOrigin(origins = &quot;*&quot;)</code> to all controllers
                    </li>
                    <li>Verify endpoint: <a href="http://localhost:8080/api/food" target="_blank" rel="noreferrer" className="text-blue-600 underline">http://localhost:8080/api/food</a></li>
                  </ol>
                </div>
              </>
            )}
            
            <button
              onClick={checkBackendStatus}
              className="mt-3 text-sm font-semibold text-red-900 hover:text-red-700 flex items-center gap-1 bg-red-200 px-3 py-1.5 rounded hover:bg-red-300 transition"
            >
              <Wifi className="w-4 h-4" />
              Retry Connection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}