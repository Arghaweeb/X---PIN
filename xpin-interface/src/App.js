import React, { useState } from 'react';
import { Zap, Thermometer, Wind, Clock, Bitcoin, QrCode, CheckCircle } from 'lucide-react';

const XPinInterface = () => {
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [duration, setDuration] = useState(30);
  const [showQR, setShowQR] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, processing, confirmed

  // Mock device data
  const devices = [
    {
      id: 'miner-001',
      type: 'Bitcoin Miner',
      name: 'Antminer S19 Pro',
      hashrate: '110 TH/s',
      power: '3250W',
      heatOutput: '11,000 BTU/h',
      status: 'available',
      pricePerHour: 1000, // satoshis
      icon: <Bitcoin style={{ width: '1.5rem', height: '1.5rem' }} />
    },
    {
      id: 'dac-001',
      type: 'DAC Unit',
      name: 'Carbon Capture Pro',
      capacity: '1 ton CO2/day',
      power: '2100W',
      heatOutput: '7,200 BTU/h',
      status: 'available',
      pricePerHour: 800,
      icon: <Wind style={{ width: '1.5rem', height: '1.5rem' }} />
    },
    {
      id: 'heat-001',
      type: 'Waste Heat System',
      name: 'ThermalMax Unit',
      capacity: '15,000 BTU/h',
      power: '150W',
      heatOutput: '15,000 BTU/h',
      status: 'available',
      pricePerHour: 300,
      icon: <Thermometer style={{ width: '1.5rem', height: '1.5rem' }} />
    },
    {
      id: 'miner-002',
      type: 'Bitcoin Miner',
      name: 'Whatsminer M30S++',
      hashrate: '112 TH/s',
      power: '3472W',
      heatOutput: '11,800 BTU/h',
      status: 'busy',
      pricePerHour: 1050,
      icon: <Bitcoin style={{ width: '1.5rem', height: '1.5rem' }} />
    }
  ];

  const durations = [15, 30, 60, 120, 240, 480]; // minutes

  const generateQRCode = () => {
    if (!selectedDevice) return;
    
    const totalCost = Math.round((selectedDevice.pricePerHour * duration) / 60);
    setShowQR(true);
    setPaymentStatus('processing');
    
    // Simulate payment confirmation after 3 seconds
    setTimeout(() => {
      setPaymentStatus('confirmed');
    }, 3000);
  };

  const resetSelection = () => {
    setSelectedDevice(null);
    setDuration(30);
    setShowQR(false);
    setPaymentStatus('pending');
  };

  const formatTime = (minutes) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMins = minutes % 60;
    return remainingMins === 0 ? `${hours}h` : `${hours}h ${remainingMins}m`;
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #1BD016, #000000)',
      padding: '1rem'
    },
    maxWidth: {
      maxWidth: '64rem',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#000000',
      marginBottom: '0.5rem'
    },
    subtitle: {
      color: '#000000',
      fontWeight: 'bold',
      marginBottom: '0.5rem'
    },
    poweredBy: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      gap: '0.5rem',
      marginTop: '0.5rem'
    },
    card: {
      background: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 10px 15px -3px rgba(82, 27, 27, 0.1)',
      padding: '1.5rem',
      marginBottom: '1.5rem'
    },
    cardTitle: {
      fontSize: '1.5rem',
      fontWeight: '600',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    deviceGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1rem'
    },
    deviceCard: {
      padding: '1rem',
      borderRadius: '0.5rem',
      border: '2px solid',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    deviceCardAvailable: {
      borderColor: '#000000',
      background: 'white'
    },
    deviceCardSelected: {
      borderColor: '#f97316',
      background: '#fff7ed'
    },
    deviceCardBusy: {
      borderColor: '#f3f4f6',
      background: '#f9fafb',
      cursor: 'not-allowed',
      opacity: '0.6'
    },
    deviceHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '0.5rem'
    },
    deviceName: {
      fontWeight: '600',
      color: '#1f2937'
    },
    deviceType: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    statusBadge: {
      padding: '0.25rem 0.5rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      marginLeft: 'auto'
    },
    statusAvailable: {
      background: '#dcfce7',
      color: '#166534'
    },
    statusBusy: {
      background: '#fee2e2',
      color: '#991b1b'
    },
    deviceSpecs: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    devicePrice: {
      fontWeight: '600',
      color: '#ea580c'
    },
    durationGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
      gap: '0.75rem'
    },
    durationButton: {
      padding: '0.75rem',
      borderRadius: '0.5rem',
      border: '2px solid',
      cursor: 'pointer',
      transition: 'all 0.2s',
      textAlign: 'center',
      background: 'white'
    },
    durationButtonActive: {
      borderColor: '#f97316',
      background: '#fff7ed',
      color: '#c2410c'
    },
    durationButtonInactive: {
      borderColor: '#e5e7eb'
    },
    costSummary: {
      marginTop: '1.5rem',
      padding: '1rem',
      background: '#f9fafb',
      borderRadius: '0.5rem'
    },
    costRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '1.125rem'
    },
    costAmount: {
      fontWeight: 'bold',
      color: '#ea580c'
    },
    generateButton: {
      background: '#f97316',
      color: 'white',
      padding: '0.75rem 2rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      margin: '0 auto',
      fontSize: '1rem'
    },
    qrContainer: {
      background: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      padding: '2rem',
      textAlign: 'center'
    },
    qrBox: {
      background: '#f3f4f6',
      padding: '2rem',
      borderRadius: '0.5rem',
      marginBottom: '1.5rem',
      maxWidth: '20rem',
      margin: '0 auto 1.5rem auto'
    },
    qrPlaceholder: {
      width: '16rem',
      height: '16rem',
      background: 'white',
      borderRadius: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px dashed #d1d5db',
      margin: '0 auto'
    },
    qrConfirmed: {
      width: '16rem',
      height: '16rem',
      background: '#f0fdf4',
      borderRadius: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid #bbf7d0',
      margin: '0 auto'
    },
    backButton: {
      color: '#f97316',
      cursor: 'pointer',
      fontWeight: '500',
      textDecoration: 'none',
      border: 'none',
      background: 'none',
      fontSize: '1rem'
    },
    paymentStatus: {
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      display: 'inline-block',
      marginBottom: '1.5rem'
    },
    paymentWaiting: {
      background: '#fff7ed',
      color: '#c2410c'
    },
    paymentConfirmed: {
      background: '#f0fdf4',
      color: '#166534'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>X-PIN Network</h1>
          <p style={styles.subtitle}>Rent Bitcoin miners, DACs, and waste heat systems</p>
          <div style={styles.poweredBy}>
            <Zap style={{ width: '1.25rem', height: '1.25rem', color: '#f97316' }} />
            <span style={{ fontSize: '0.875rem', color: '##000000' }}>Created By the Agile Energy X Team</span>
          </div>
        </div>

        {!showQR ? (
          <div>
            {/* Device Selection */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>
                <QrCode style={{ width: '1.5rem', height: '1.5rem' }} />
                Select Device
              </h2>
              <div style={styles.deviceGrid}>
                {devices.map((device) => (
                  <div
                    key={device.id}
                    onClick={() => device.status === 'available' && setSelectedDevice(device)}
                    style={{
                      ...styles.deviceCard,
                      ...(selectedDevice?.id === device.id 
                        ? styles.deviceCardSelected 
                        : device.status === 'available' 
                        ? styles.deviceCardAvailable 
                        : styles.deviceCardBusy)
                    }}
                  >
                    <div style={styles.deviceHeader}>
                      {device.icon}
                      <div>
                        <h3 style={styles.deviceName}>{device.name}</h3>
                        <p style={styles.deviceType}>{device.type}</p>
                      </div>
                      <div style={{
                        ...styles.statusBadge,
                        ...(device.status === 'available' ? styles.statusAvailable : styles.statusBusy)
                      }}>
                        {device.status}
                      </div>
                    </div>
                    
                    <div style={styles.deviceSpecs}>
                      {device.hashrate && <div>Hash Rate: {device.hashrate}</div>}
                      {device.capacity && <div>Capacity: {device.capacity}</div>}
                      <div>Power: {device.power}</div>
                      <div>Heat Output: {device.heatOutput}</div>
                      <div style={styles.devicePrice}>
                        {device.pricePerHour} sats/hour
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Duration Selection */}
            {selectedDevice && (
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>
                  <Clock style={{ width: '1.5rem', height: '1.5rem' }} />
                  Select Duration
                </h2>
                <div style={styles.durationGrid}>
                  {durations.map((mins) => (
                    <button
                      key={mins}
                      onClick={() => setDuration(mins)}
                      style={{
                        ...styles.durationButton,
                        ...(duration === mins ? styles.durationButtonActive : styles.durationButtonInactive)
                      }}
                    >
                      {formatTime(mins)}
                    </button>
                  ))}
                </div>
                
                <div style={styles.costSummary}>
                  <div style={styles.costRow}>
                    <span>Total Cost:</span>
                    <span style={styles.costAmount}>
                      {Math.round((selectedDevice.pricePerHour * duration) / 60)} sats
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Generate QR Button */}
            {selectedDevice && (
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={generateQRCode}
                  style={styles.generateButton}
                >
                  <QrCode style={{ width: '1.25rem', height: '1.25rem' }} />
                  Generate Payment QR Code
                </button>
              </div>
            )}
          </div>
        ) : (
          /* QR Code Display */
          <div style={styles.qrContainer}>
            <h2 style={{ ...styles.cardTitle, justifyContent: 'center' }}>Lightning Payment</h2>
            
            <div style={styles.qrBox}>
              {paymentStatus === 'processing' ? (
                <div style={styles.qrPlaceholder}>
                  <div style={{ textAlign: 'center' }}>
                    <QrCode style={{ width: '4rem', height: '4rem', margin: '0 auto 1rem', color: '#9ca3af' }} />
                    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>QR Code would appear here</p>
                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                      (In real implementation, this would be generated by BTCPay Server)
                    </p>
                  </div>
                </div>
              ) : (
                <div style={styles.qrConfirmed}>
                  <div style={{ textAlign: 'center' }}>
                    <CheckCircle style={{ width: '4rem', height: '4rem', margin: '0 auto 1rem', color: '#22c55e' }} />
                    <p style={{ color: '#15803d', fontWeight: '600' }}>Payment Confirmed!</p>
                    <p style={{ fontSize: '0.875rem', color: '#16a34a', marginTop: '0.5rem' }}>Device activating...</p>
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginBottom: '1.5rem', color: '#6b7280' }}>
              <p><strong>Device:</strong> {selectedDevice.name}</p>
              <p><strong>Duration:</strong> {formatTime(duration)}</p>
              <p><strong>Cost:</strong> {Math.round((selectedDevice.pricePerHour * duration) / 60)} sats</p>
            </div>

            {paymentStatus === 'processing' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Scan with your Lightning wallet to pay</p>
                <div style={{ ...styles.paymentStatus, ...styles.paymentWaiting }}>
                  Waiting for payment...
                </div>
              </div>
            )}

            {paymentStatus === 'confirmed' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ ...styles.paymentStatus, ...styles.paymentConfirmed }}>
                  ✓ Payment received! Device will run for {formatTime(duration)}
                </div>
              </div>
            )}

            <button
              onClick={resetSelection}
              style={styles.backButton}
            >
              ← Back to device selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default XPinInterface;