import { BarChart3, Users, MessageSquare, TrendingUp, AlertCircle } from 'lucide-react';
import { Message } from '../App';

interface DashboardProps {
  messages: Message[];
}

export function Dashboard({ messages }: DashboardProps) {
  const totalQueries = messages.filter(m => m.type === 'farmer').length;
  const escalatedQueries = messages.filter(m => m.escalated).length;
  const avgConfidence = messages
    .filter(m => m.type === 'ai' && m.confidence)
    .reduce((acc, m) => acc + (m.confidence || 0), 0) / 
    (messages.filter(m => m.type === 'ai' && m.confidence).length || 1);

  const queryCategories = [
    { category: 'पेड़-पौधे की बीमारी', count: 45, color: 'bg-red-500' },
    { category: 'मौसम जानकारी', count: 38, color: 'bg-blue-500' },
    { category: 'सब्सिडी योजना', count: 32, color: 'bg-green-500' },
    { category: 'कीट नियंत्रण', count: 28, color: 'bg-yellow-500' },
    { category: 'अन्य', count: 15, color: 'bg-gray-500' }
  ];

  const recentEscalations = [
    { id: 1, query: 'धान में झुलसा रोग का इलाज', time: '2 घंटे पहले', status: 'pending' },
    { id: 2, query: 'आम के बागान में कीड़े की समस्या', time: '4 घंटे पहले', status: 'resolved' },
    { id: 3, query: 'गेहूं की नई किस्म की जानकारी', time: '6 घंटे पहले', status: 'resolved' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h2>
        <div className="text-sm text-gray-500">आज तक की रिपोर्ट</div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">कुल प्रश्न</p>
              <p className="text-2xl font-bold text-gray-800">{totalQueries}</p>
            </div>
            <MessageSquare className="w-10 h-10 text-blue-500" />
          </div>
          <div className="mt-4 text-sm text-green-600">
            +12% पिछले महीने से
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">AI सटीकता</p>
              <p className="text-2xl font-bold text-gray-800">{Math.round(avgConfidence * 100)}%</p>
            </div>
            <TrendingUp className="w-10 h-10 text-green-500" />
          </div>
          <div className="mt-4 text-sm text-green-600">
            +5% सुधार
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">एस्केलेशन</p>
              <p className="text-2xl font-bold text-gray-800">{escalatedQueries}</p>
            </div>
            <AlertCircle className="w-10 h-10 text-orange-500" />
          </div>
          <div className="mt-4 text-sm text-red-600">
            +3 आज
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">सक्रिय किसान</p>
              <p className="text-2xl font-bold text-gray-800">1,247</p>
            </div>
            <Users className="w-10 h-10 text-purple-500" />
          </div>
          <div className="mt-4 text-sm text-green-600">
            +8% नए यूजर
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Query Categories */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-500" />
            प्रश्न श्रेणियां
          </h3>
          <div className="space-y-4">
            {queryCategories.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.category}</span>
                    <span className="text-sm text-gray-500">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${item.color}`}
                      style={{ width: `${(item.count / 50) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Escalations */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-orange-500" />
            हाल की एस्केलेशन
          </h3>
          <div className="space-y-4">
            {recentEscalations.map((item) => (
              <div key={item.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                <div className={`w-3 h-3 rounded-full mt-2 ${
                  item.status === 'resolved' ? 'bg-green-500' : 'bg-orange-500'
                }`}></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{item.query}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm text-gray-500">{item.time}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      item.status === 'resolved' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {item.status === 'resolved' ? 'हल हो गया' : 'प्रतीक्षित'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">मासिक प्रदर्शन</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">98.5%</div>
            <div className="text-sm text-gray-600">अपटाइम</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">1.2s</div>
            <div className="text-sm text-gray-600">औसत रिस्पॉन्स</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">4.8</div>
            <div className="text-sm text-gray-600">यूजर रेटिंग</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">15%</div>
            <div className="text-sm text-gray-600">एस्केलेशन रेट</div>
          </div>
        </div>
      </div>
    </div>
  );
}