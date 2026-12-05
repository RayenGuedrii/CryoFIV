module.exports = {
  content: ['./src/index.html'],
  safelist: [
    'text-[11px]', 'text-[10px]', 'max-h-[560px]', 'max-h-[600px]', 'max-h-[620px]',
    'w-[110px]', 'h-[110px]', 'rounded-[32px]', 'inset-[110px]',
    'bg-red-50','bg-orange-50','bg-green-50','text-red-700','text-orange-700','text-green-700',
    'border-red-200','border-orange-200','border-green-200','bg-red-100','hover:bg-red-100',
    'text-red-600','bg-blue-50','bg-blue-100','bg-medical','text-medical'
  ],
  theme: {
    extend: {
      colors: {
        medical: '#0066B2',
        medical2: '#1C7293',
        soft: '#F4F8FB',
        success: '#16A34A',
        danger: '#DC2626',
        warn: '#F59E0B'
      },
      fontFamily: { sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'] }
    }
  }
};
