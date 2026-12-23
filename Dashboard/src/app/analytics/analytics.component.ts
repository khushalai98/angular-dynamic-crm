import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
interface ChartItem {
  month: string;
  value: number;
}

interface StatItem {
  title: string;
  value: number;
  unit: string;
  change: number;
  icon: string;
  color: string;
}

interface TrafficSource {
  id: number;
  name: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule
  ],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss'
})
export class AnalyticsComponent implements OnInit {

  private readonly STORAGE_KEY = 'dashboard_analytics';
  private isBrowser: boolean;
  searchTerm = '';
  selectedPeriod = '365';
  selectedMetric = 'Total Users';

  // DEFAULT KPI DATA
  private readonly defaultStats: StatItem[] = [
    {
      title: 'Total Users',
      value: 50000,
      unit: '',
      change: 12,
      icon: 'groups',
      color: 'purple'
    },
    {
      title: 'Total Projects',
      value: 243,
      unit: '',
      change: 8,
      icon: 'folder',
      color: 'blue'
    },
    {
      title: 'System Uptime',
      value: 98.6,
      unit: '%',
      change: 2.5,
      icon: 'schedule',
      color: 'green'
    }
  ];

  stats: StatItem[] = [];
  periods = [
    { label: 'Last 7 Days', value: '7' },
    { label: 'Last 30 Days', value: '30' },
    { label: 'Last 90 Days', value: '90' },
    { label: 'Last 1 Year', value: '365' }
  ];

  // GROWTH TREND
  private readonly defaultDatasets: Record<string, ChartItem[]> = {
    '7': [
      { month: 'Mon', value: 30 },
      { month: 'Tue', value: 45 },
      { month: 'Wed', value: 35 },
      { month: 'Thu', value: 65 },
      { month: 'Fri', value: 50 },
      { month: 'Sat', value: 75 },
      { month: 'Sun', value: 60 }
    ],
    '30': [
      { month: 'Week 1', value: 35 },
      { month: 'Week 2', value: 50 },
      { month: 'Week 3', value: 40 },
      { month: 'Week 4', value: 75 }
    ],
    '90': [
      { month: 'Jan', value: 35 },
      { month: 'Feb', value: 55 },
      { month: 'Mar', value: 45 },
      { month: 'Apr', value: 70 },
      { month: 'May', value: 60 },
      { month: 'Jun', value: 85 }
    ],
    '365': [
      { month: 'Jan', value: 30 },
      { month: 'Feb', value: 45 },
      { month: 'Mar', value: 40 },
      { month: 'Apr', value: 60 },
      { month: 'May', value: 50 },
      { month: 'Jun', value: 75 },
      { month: 'Jul', value: 65 },
      { month: 'Aug', value: 85 },
      { month: 'Sep', value: 70 },
      { month: 'Oct', value: 90 },
      { month: 'Nov', value: 75 },
      { month: 'Dec', value: 95 }
    ]
  };

  datasets = this.defaultDatasets;
  chartData: ChartItem[] = [];
  chartPoints = '';
  chartAreaPoints = '';

  // TRAFFIC SOURCES
  private readonly defaultTrafficSources: TrafficSource[] = [
    { id: 1, name: 'Direct', value: 45, color: '#8065df' },
    { id: 2, name: 'Social Media', value: 30, color: '#22b573' },
    { id: 3, name: 'Referral', value: 15, color: '#ff9f43' },
    { id: 4, name: 'Others', value: 10, color: '#36a2eb' }
  ];

  trafficSources: TrafficSource[] = [];
  trafficGradient = '';

  // KPI EDIT FORM
  editingStat: StatItem | null = null;
  statDraftValue: number | null = null;
  statDraftChange: number | null = null;
  statError = '';

  // TRAFFIC CRUD FORM
  showTrafficForm = false;
  editingTrafficId: number | null = null;

  trafficForm = {
    name: '',
    value: 0,
    color: '#8065df'
  };

  trafficError = '';

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);

    this.stats = this.getDefaultStats();
    this.trafficSources = this.getDefaultTrafficSources();
  }

  ngOnInit(): void {
    this.loadData();
    this.updatePeriod();
    this.updateTrafficGradient();
  }

  // GET DEFAULT DATA
  private getDefaultStats(): StatItem[] {
    return this.defaultStats.map(item => ({ ...item }));
  }

  private getDefaultTrafficSources(): TrafficSource[] {
    return this.defaultTrafficSources.map(item => ({ ...item }));
  }

  // SEARCH
  get filteredStats(): StatItem[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.stats;
    }

    return this.stats.filter(item =>
      item.title.toLowerCase().includes(term)
    );
  }

  get filteredTrafficSources(): TrafficSource[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.trafficSources;
    }

    return this.trafficSources.filter(source =>
      source.name.toLowerCase().includes(term)
    );
  }

  // COMPACT NUMBER FORMAT: 1K, 50K, 1.2M, 60M
  formatStatValue(item: StatItem): string {
    if (item.title === 'System Uptime') {
      return item.value.toFixed(1);
    }

    if (item.value < 1000) {
      return item.value.toString();
    }

    return new Intl.NumberFormat('en', {
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(item.value);
  }

  formatChange(value: number): string {
    return Math.abs(value).toFixed(1).replace(/\.0$/, '');
  }

  // SELECTED GROWTH METRIC
  get selectedMetricItem(): StatItem {
    return this.stats.find(
      item => item.title === this.selectedMetric
    ) ?? this.stats[0];
  }

  get selectedMetricValue(): string {
    return this.formatStatValue(this.selectedMetricItem);
  }

  get selectedMetricUnit(): string {
    return this.selectedMetricItem.unit;
  }

  get selectedMetricChange(): number {
    return this.selectedMetricItem.change;
  }

  // KPI EDIT
  openStatEditor(item: StatItem): void {
    this.editingStat = item;
    this.statDraftValue = item.value;
    this.statDraftChange = item.change;
    this.statError = '';
  }

  saveStatChanges(): void {
    if (!this.editingStat) {
      return;
    }

    const value = Number(this.statDraftValue);
    const change = Number(this.statDraftChange);

    if (
      this.statDraftValue === null ||
      !Number.isFinite(value) ||
      value < 0
    ) {
      this.statError = 'Please enter a valid value.';
      return;
    }

    if (
      this.editingStat.title !== 'System Uptime' &&
      !Number.isInteger(value)
    ) {
      this.statError = 'Users and Projects must be whole numbers.';
      return;
    }

    if (
      this.editingStat.title === 'System Uptime' &&
      value > 100
    ) {
      this.statError = 'System Uptime cannot exceed 100%.';
      return;
    }

    if (
      this.statDraftChange === null ||
      !Number.isFinite(change) ||
      change < -100 ||
      change > 100
    ) {
      this.statError = 'Growth percentage must be between -100 and 100.';
      return;
    }

    this.editingStat.value = value;
    this.editingStat.change = change;

    this.cancelStatEdit();
    this.updatePeriod();
    this.saveData();
  }

  cancelStatEdit(): void {
    this.editingStat = null;
    this.statDraftValue = null;
    this.statDraftChange = null;
    this.statError = '';
  }

  // GROWTH CHART
  updatePeriod(): void {
    const data = this.datasets[this.selectedPeriod];
    const metric = this.selectedMetricItem;

    if (!data || !metric || data.length === 0) {
      this.chartData = [];
      this.chartPoints = '';
      this.chartAreaPoints = '';
      this.saveData();
      return;
    }

    const currentValue = metric.value;
    const growth = metric.change / 100;

    const baseMax = Math.max(
      ...data.map(item => item.value),
      1
    );

    this.chartData = data.map((item, index) => {
      const progress = index / Math.max(data.length - 1, 1);
      const trend = item.value / baseMax;
      const growthFactor = 1 + growth * progress;

      return {
        month: item.month,
        value: currentValue * trend * growthFactor
      };
    });

    const width = 600;
    const height = 200;
    const padding = 20;

    const maxValue = Math.max(
      ...this.chartData.map(item => item.value),
      1
    );

    const points = this.chartData.map((item, index) => {
      const x = padding +
        (index * (width - padding * 2)) /
        Math.max(this.chartData.length - 1, 1);

      const y = height - padding -
        (item.value / maxValue) * (height - padding * 2);

      return { x, y };
    });

    this.chartPoints = points
      .map(point => `${point.x},${point.y}`)
      .join(' ');

    this.chartAreaPoints =
      `${padding},${height - padding} ` +
      this.chartPoints +
      ` ${width - padding},${height - padding}`;

    this.saveData();
  }

  // TRAFFIC TOTAL
  get trafficTotal(): number {
    return Number(
      this.trafficSources.reduce(
        (total, source) => total + source.value,
        0
      ).toFixed(2)
    );
  }

  get remainingTraffic(): number {
    return Number(
      Math.max(0, 100 - this.trafficTotal).toFixed(2)
    );
  }

  // ADD TRAFFIC
  openAddTrafficForm(): void {
    this.editingTrafficId = null;

    this.trafficForm = {
      name: '',
      value: 0,
      color: '#8065df'
    };

    this.trafficError = '';
    this.showTrafficForm = true;
  }

  // EDIT TRAFFIC
  editTrafficSource(source: TrafficSource): void {
    this.editingTrafficId = source.id;

    this.trafficForm = {
      name: source.name,
      value: source.value,
      color: source.color
    };

    this.trafficError = '';
    this.showTrafficForm = true;
  }

  // SAVE TRAFFIC
  saveTrafficSource(): void {
    const name = this.trafficForm.name.trim();
    const value = Number(this.trafficForm.value);
    const color = this.trafficForm.color;

    if (!name) {
      this.trafficError = 'Source name is required.';
      return;
    }

    if (name.length < 2 || name.length > 30) {
      this.trafficError = 'Name must be between 2 and 30 characters.';
      return;
    }

    const duplicate = this.trafficSources.some(source =>
      source.name.toLowerCase() === name.toLowerCase() &&
      source.id !== this.editingTrafficId
    );

    if (duplicate) {
      this.trafficError = 'This traffic source already exists.';
      return;
    }

    if (
      !Number.isFinite(value) ||
      value <= 0 ||
      value > 100
    ) {
      this.trafficError = 'Percentage must be greater than 0 and at most 100.';
      return;
    }

    if (!/^#[0-9a-fA-F]{6}$/.test(color)) {
      this.trafficError = 'Please select a valid color.';
      return;
    }

    const oldValue = this.editingTrafficId === null
      ? 0
      : this.trafficSources.find(
        source => source.id === this.editingTrafficId
      )?.value ?? 0;

    const newTotal = this.trafficTotal - oldValue + value;

    if (newTotal > 100) {
      const available = 100 - (this.trafficTotal - oldValue);

      this.trafficError =
        `Only ${available.toFixed(2)}% is available.`;

      return;
    }

    // UPDATE
    if (this.editingTrafficId !== null) {
      this.trafficSources = this.trafficSources.map(source =>
        source.id === this.editingTrafficId
          ? { ...source, name, value, color }
          : source
      );
    }

    // CREATE
    else {
      const newId = this.trafficSources.length
        ? Math.max(...this.trafficSources.map(source => source.id)) + 1
        : 1;

      this.trafficSources.push({
        id: newId,
        name,
        value,
        color
      });
    }

    this.cancelTrafficForm();
    this.updateTrafficGradient();
    this.saveData();
  }

  // DELETE TRAFFIC
  deleteTrafficSource(id: number): void {
    if (!this.isBrowser) {
      return;
    }

    const confirmed = confirm(
      'Are you sure you want to delete this traffic source?'
    );

    if (!confirmed) {
      return;
    }

    this.trafficSources = this.trafficSources.filter(
      source => source.id !== id
    );

    this.updateTrafficGradient();
    this.saveData();
  }

  cancelTrafficForm(): void {
    this.showTrafficForm = false;
    this.editingTrafficId = null;
    this.trafficError = '';
  }

  // DONUT CHART
  updateTrafficGradient(): void {
    let currentPercentage = 0;

    const gradientParts = this.trafficSources.map(source => {
      const start = currentPercentage;
      currentPercentage += source.value;

      return `${source.color} ${start}% ${currentPercentage}%`;
    });

    if (currentPercentage < 100) {
      gradientParts.push(
        `#e8e6ef ${currentPercentage}% 100%`
      );
    }

    this.trafficGradient = gradientParts.length
      ? `conic-gradient(${gradientParts.join(', ')})`
      : 'conic-gradient(#e8e6ef 0% 100%)';
  }

  // RESET ALL DATA
  resetAnalytics(): void {
    if (!this.isBrowser) {
      return;
    }

    const confirmed = confirm(
      'Reset all analytics data? This will restore the default values.'
    );

    if (!confirmed) {
      return;
    }

    // Restore KPI cards
    this.stats = this.getDefaultStats();

    // Restore traffic sources, including deleted sources
    this.trafficSources = this.getDefaultTrafficSources();

    // Restore chart selections
    this.selectedPeriod = '365';
    this.selectedMetric = 'Total Users';

    // Close open forms
    this.cancelStatEdit();
    this.cancelTrafficForm();

    // Restore chart and donut
    this.updatePeriod();
    this.updateTrafficGradient();

    // Save restored default data to LocalStorage
    this.saveData();
  }

  // SAVE TO LOCAL STORAGE
  saveData(): void {
    if (!this.isBrowser) {
      return;
    }

    const data = {
      stats: this.stats,
      selectedPeriod: this.selectedPeriod,
      selectedMetric: this.selectedMetric,
      trafficSources: this.trafficSources
    };

    try {
      localStorage.setItem(
        this.STORAGE_KEY,
        JSON.stringify(data)
      );
    } catch (error) {
      console.error('Unable to save analytics data:', error);
    }
  }

  // LOAD FROM LOCAL STORAGE
  loadData(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      const savedData = localStorage.getItem(this.STORAGE_KEY);

      if (!savedData) {
        return;
      }

      const data = JSON.parse(savedData);

      // LOAD KPI VALUES
      if (Array.isArray(data.stats)) {
        this.stats = this.defaultStats.map(defaultStat => {
          const savedStat = data.stats.find(
            (item: StatItem) =>
              item.title === defaultStat.title ||
              (
                defaultStat.title === 'System Uptime' &&
                item.title === 'Uptime'
              )
          );

          if (!savedStat) {
            return { ...defaultStat };
          }

          const value = Number(savedStat.value);
          const change = Number(savedStat.change);

          if (
            !Number.isFinite(value) ||
            value < 0 ||
            !Number.isFinite(change) ||
            change < -100 ||
            change > 100
          ) {
            return { ...defaultStat };
          }

          if (
            defaultStat.title === 'System Uptime' &&
            value > 100
          ) {
            return { ...defaultStat };
          }

          return {
            ...defaultStat,
            value,
            change
          };
        });
      }

      // LOAD PERIOD
      if (
        typeof data.selectedPeriod === 'string' &&
        this.datasets[data.selectedPeriod]
      ) {
        this.selectedPeriod = data.selectedPeriod;
      }

      // LOAD SELECTED METRIC
      const validMetrics = [
        'Total Users',
        'Total Projects',
        'System Uptime'
      ];

      if (validMetrics.includes(data.selectedMetric)) {
        this.selectedMetric = data.selectedMetric;
      }

      // LOAD TRAFFIC SOURCES
      if (Array.isArray(data.trafficSources)) {
        const validSources: TrafficSource[] =
          data.trafficSources.filter((source: TrafficSource) =>
            Number.isInteger(source.id) &&
            typeof source.name === 'string' &&
            source.name.trim().length >= 2 &&
            source.name.trim().length <= 30 &&
            Number.isFinite(Number(source.value)) &&
            Number(source.value) > 0 &&
            Number(source.value) <= 100 &&
            /^#[0-9a-fA-F]{6}$/.test(source.color)
          );

        const total = validSources.reduce(
          (sum, source) => sum + Number(source.value),
          0
        );

        if (total <= 100) {
          this.trafficSources = validSources;
        }
      }

    } catch (error) {
      console.error('Unable to load analytics data:', error);
    }
  }
}
