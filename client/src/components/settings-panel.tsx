import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Shield, 
  Bell, 
  Database, 
  FileOutput, 
  Zap, 
  Target, 
  AlertTriangle, 
  TrendingUp,
  Clock,
  Users,
  Lock,
  Download,
  Webhook
} from "lucide-react";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const [settings, setSettings] = useState({
    // AI Processing Settings
    aiModel: 'claude-sonnet-4',
    processingSpeed: 'balanced',
    confidenceThreshold: 75,
    
    // Banking Compliance
    regulatoryMode: 'full',
    complianceAlerts: true,
    auditTrail: true,
    dataRetention: '7-years',
    
    // Notifications
    realTimeAlerts: true,
    emailReports: true,
    slackIntegration: false,
    alertThreshold: 80,
    
    // Data & Export
    autoExport: true,
    exportFormat: 'excel',
    encryptionLevel: 'enterprise',
    
    // Performance
    batchSize: 100,
    cacheEnabled: true,
    preloadAnalytics: true
  });

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto w-full">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Settings className="w-6 h-6 text-blue-accent" />
                Enterprise Configuration Center
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Configure AI processing, compliance, security, and system preferences for your financial feedback analysis platform.
              </p>
            </div>
            <Button variant="ghost" onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* AI Processing Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-accent" />
                AI Processing Engine
              </CardTitle>
              <CardDescription>
                Configure Claude AI model settings and processing parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ai-model" className="block text-sm font-medium mb-2">AI Model Version</label>
                  <Select value={settings.aiModel} onValueChange={(value) => updateSetting('aiModel', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="claude-sonnet-4">Claude 4.0 Sonnet (Recommended)</SelectItem>
                      <SelectItem value="claude-3-7-sonnet">Claude 3.7 Sonnet</SelectItem>
                      <SelectItem value="claude-3-5-sonnet">Claude 3.5 Sonnet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="processing-speed" className="block text-sm font-medium mb-2">Processing Mode</label>
                  <Select value={settings.processingSpeed} onValueChange={(value) => updateSetting('processingSpeed', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fast">Fast (Lower accuracy)</SelectItem>
                      <SelectItem value="balanced">Balanced (Recommended)</SelectItem>
                      <SelectItem value="thorough">Thorough (Higher accuracy)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Confidence Threshold: {settings.confidenceThreshold}%
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="5"
                  value={settings.confidenceThreshold}
                  onChange={(e) => updateSetting('confidenceThreshold', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Batch Processing Size: {settings.batchSize} items
                </label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="25"
                  value={settings.batchSize}
                  onChange={(e) => updateSetting('batchSize', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </CardContent>
          </Card>

          {/* Banking Compliance & Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-trust-green" />
                Banking Compliance & Security
              </CardTitle>
              <CardDescription>
                Federal regulatory compliance and enterprise security settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="regulatory-mode" className="block text-sm font-medium mb-2">Regulatory Compliance</label>
                  <Select value={settings.regulatoryMode} onValueChange={(value) => updateSetting('regulatoryMode', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Full Compliance (CFPB + GDPR)</SelectItem>
                      <SelectItem value="banking">Banking Only (CFPB + OCC)</SelectItem>
                      <SelectItem value="basic">Basic Compliance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="data-retention" className="block text-sm font-medium mb-2">Data Retention Policy</label>
                  <Select value={settings.dataRetention} onValueChange={(value) => updateSetting('dataRetention', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7-years">7 Years (Banking Standard)</SelectItem>
                      <SelectItem value="5-years">5 Years</SelectItem>
                      <SelectItem value="3-years">3 Years</SelectItem>
                      <SelectItem value="1-year">1 Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="block text-sm font-medium">Compliance Alert System</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Real-time regulatory violation detection</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.complianceAlerts}
                  onChange={(e) => updateSetting('complianceAlerts', e.target.checked)}
                  className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="block text-sm font-medium">Complete Audit Trail</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400">SOX compliance audit logging</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.auditTrail}
                  onChange={(e) => updateSetting('auditTrail', e.target.checked)}
                  className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* Notifications & Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-warning-amber" />
                Smart Notifications & Alerts
              </CardTitle>
              <CardDescription>
                Configure real-time alerts and executive reporting
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="block text-sm font-medium">Real-time Alerts</span>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Instant notifications</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.realTimeAlerts}
                    onChange={(e) => updateSetting('realTimeAlerts', e.target.checked)}
                    className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="block text-sm font-medium">Email Reports</span>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Daily/weekly summaries</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.emailReports}
                    onChange={(e) => updateSetting('emailReports', e.target.checked)}
                    className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="block text-sm font-medium">Slack Integration</span>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Team notifications</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.slackIntegration}
                    onChange={(e) => updateSetting('slackIntegration', e.target.checked)}
                    className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Priority Alert Threshold: {settings.alertThreshold}%
                </label>
                <input
                  type="range"
                  min="60"
                  max="100"
                  step="5"
                  value={settings.alertThreshold}
                  onChange={(e) => updateSetting('alertThreshold', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </CardContent>
          </Card>

          {/* Data Management & Export */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-accent" />
                Data Management & Export
              </CardTitle>
              <CardDescription>
                Configure data export, encryption, and business intelligence integration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="export-format" className="block text-sm font-medium mb-2">Export Format</label>
                  <Select value={settings.exportFormat} onValueChange={(value) => updateSetting('exportFormat', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excel">Excel (XLSX)</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="encryption-level" className="block text-sm font-medium mb-2">Encryption Level</label>
                  <Select value={settings.encryptionLevel} onValueChange={(value) => updateSetting('encryptionLevel', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="enterprise">Enterprise (AES-256)</SelectItem>
                      <SelectItem value="standard">Standard (AES-128)</SelectItem>
                      <SelectItem value="basic">Basic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="block text-sm font-medium">Automatic Data Export</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Schedule automated exports to BI systems</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoExport}
                  onChange={(e) => updateSetting('autoExport', e.target.checked)}
                  className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* Performance & System */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-trust-green" />
                Performance Optimization
              </CardTitle>
              <CardDescription>
                System performance and caching configuration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="block text-sm font-medium">Smart Caching</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Cache frequent queries</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.cacheEnabled}
                    onChange={(e) => updateSetting('cacheEnabled', e.target.checked)}
                    className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="block text-sm font-medium">Preload Analytics</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Background data preparation</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.preloadAnalytics}
                    onChange={(e) => updateSetting('preloadAnalytics', e.target.checked)}
                    className="w-4 h-4 text-blue-accent bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <Badge variant="outline" className="text-trust-green border-trust-green">
                <Shield className="w-3 h-3 mr-1" />
                SOX Compliant
              </Badge>
              <Badge variant="outline" className="text-blue-accent border-blue-accent">
                <Lock className="w-3 h-3 mr-1" />
                Bank-Grade Security
              </Badge>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button className="bg-blue-accent hover:bg-blue-600">
                Save Configuration
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SettingsButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button 
        variant="ghost" 
        size="sm"
        onClick={() => setIsOpen(true)}
        className="p-2 text-gray-warm hover:text-blue-accent transition-colors"
        title="Open Enterprise Settings"
      >
        <Settings className="w-5 h-5" />
      </Button>
      <SettingsPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}