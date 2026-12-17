import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator'
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { SelectionModel } from '@angular/cdk/collections';
import { FormsModule } from '@angular/forms';

type FilterName = 'Status' | 'Region' | 'Costs';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatCheckboxModule,FormsModule, MatIconModule, CommonModule, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss'
})
export class DetailsComponent implements AfterViewInit {


  selectedFilter: FilterName | null = null;

  draftValue = '';

  activeFilters: {
    Status: string;
    Region: string;
    Costs: string;
  } = {
    Status: '',
    Region: '',
    Costs: ''
  };

  filterOptions: Record<FilterName, string[]> = {
    Status: ['Active', 'Inactive', 'Pending'],
    Region: ['US-West', 'US-East', 'EU-West', 'Asia'],
    Costs: ['Low', 'Medium', 'High']
  };

  openFilter(filter: FilterName): void {
    this.selectedFilter = filter;
    this.draftValue = this.activeFilters[filter];
  }

  applyOverviewFilter(): void {
    if (!this.selectedFilter || !this.draftValue) {
      return;
    }

    this.activeFilters[this.selectedFilter] = this.draftValue;
    this.selectedFilter = null;
    this.draftValue = '';
  }

  removeFilter(filter: FilterName): void {
    this.activeFilters[filter] = '';
  }

  clearFilters(): void {
    this.activeFilters = {
      Status: '',
      Region: '',
      Costs: ''
    };

    this.selectedFilter = null;
    this.draftValue = '';
  }


  displayedColumns: string[] = ['select', 'owner', 'status', 'costs', 'region', 'stability', 'lastEdited'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  selection = new SelectionModel<PeriodicElement>(true, []);

  // Check all selected or not
  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.filteredData.length;

    return numRows > 0 && numSelected === numRows;
  }

  // Select all checkbox
  masterToggle(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...this.dataSource.filteredData);
    }
  }

  // Select individual checkbox
  toggleRow(row: PeriodicElement): void {
    this.selection.toggle(row);
  }

  // Reset selection
  resetSelection(): void {
    this.selection.clear();
  }

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  applyFilter(event: Event) {
    const filterValue =
      (event.target as HTMLInputElement).value;

    this.dataSource.filter = filterValue.trim().toLowerCase();
  }


}


export interface PeriodicElement {
  owner: string;
  status: string;
  costs: string;
  region: string;
  stability: number;
  lastEdited: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {
    owner: 'John Doe',
    status: 'Live',
    costs: '$5,422.35',
    region: 'US-West 1',
    stability: 99,
    lastEdited: '23/09/2023 13:00'
  },
  {
    owner: 'Jane Smith',
    status: 'Live',
    costs: '$6,087.11',
    region: 'US-East 2',
    stability: 91,
    lastEdited: '22/09/2023 10:45'
  },
  {
    owner: 'Alejandro Garcia',
    status: 'Live',
    costs: '$7,234.56',
    region: 'EU-West 1',
    stability: 12,
    lastEdited: '17/05/2021 08:32'
  },
  {
    owner: 'Wei Zhang',
    status: 'Inactive',
    costs: '$0.00',
    region: 'US-West 2',
    stability: 0,
    lastEdited: '10/11/2022 15:24'
  },
  {
    owner: 'Maria Rossi',
    status: 'Live',
    costs: '$8,190.77',
    region: 'US-East 1',
    stability: 8,
    lastEdited: '05/06/2023 12:16'
  },
  {
    owner: 'Nina Müller',
    status: 'Archived',
    costs: '$7,609.32',
    region: 'EU-North 1',
    stability: 20,
    lastEdited: '23/01/2022 11:11'
  },
  {
    owner: "Liam O'Sullivan",
    status: 'Live',
    costs: '$5,204.98',
    region: 'US-West 1',
    stability: 18,
    lastEdited: '14/03/2023 14:45'
  },
  {
    owner: 'Amir Fleischlin',
    status: 'Inactive',
    costs: '$0.00',
    region: 'EU-Central 1',
    stability: 0,
    lastEdited: '12/02/2023 09:12'
  },
  {
    owner: 'Yuki Tanaka',
    status: 'Live',
    costs: '$9,874.56',
    region: 'US-East 1',
    stability: 6,
    lastEdited: '19/08/2022 16:03'
  },
  {
    owner: 'Fatima Al-Farsi',
    status: 'Live',
    costs: '$5,486.99',
    region: 'EU-West 1',
    stability: 12,
    lastEdited: '29/11/2021 17:25'
  },
  {
    owner: 'Robert Wilson',
    status: 'Live',
    costs: '$4,325.80',
    region: 'US-Central 1',
    stability: 95,
    lastEdited: '12/10/2023 09:30'
  },
  {
    owner: 'Emma Johnson',
    status: 'Inactive',
    costs: '$0.00',
    region: 'EU-West 2',
    stability: 0,
    lastEdited: '18/07/2023 11:20'
  },
  {
    owner: 'David Miller',
    status: 'Live',
    costs: '$8,765.43',
    region: 'Asia-Pacific 1',
    stability: 87,
    lastEdited: '25/10/2023 14:10'
  },
  {
    owner: 'Sofia Martinez',
    status: 'Archived',
    costs: '$3,210.50',
    region: 'US-East 2',
    stability: 45,
    lastEdited: '08/09/2023 16:45'
  },
  {
    owner: 'Oliver Brown',
    status: 'Live',
    costs: '$6,950.25',
    region: 'EU-Central 1',
    stability: 93,
    lastEdited: '30/10/2023 10:15'
  },
  {
    owner: 'Isabella Garcia',
    status: 'Live',
    costs: '$7,450.90',
    region: 'Asia-Pacific 2',
    stability: 89,
    lastEdited: '02/11/2023 12:30'
  },
  {
    owner: 'Noah Anderson',
    status: 'Inactive',
    costs: '$0.00',
    region: 'US-West 2',
    stability: 0,
    lastEdited: '15/08/2023 08:50'
  },
  {
    owner: 'Ava Thompson',
    status: 'Live',
    costs: '$9,120.75',
    region: 'EU-North 1',
    stability: 97,
    lastEdited: '05/11/2023 15:40'
  },
  {
    owner: 'Ethan White',
    status: 'Archived',
    costs: '$2,890.60',
    region: 'US-Central 1',
    stability: 35,
    lastEdited: '21/06/2023 13:25'
  },
  {
    owner: 'Mia Robinson',
    status: 'Live',
    costs: '$5,780.40',
    region: 'Asia-Pacific 1',
    stability: 92,
    lastEdited: '09/11/2023 09:45'
  },
  {
    owner: 'Lucas Martin',
    status: 'Live',
    costs: '$6,340.20',
    region: 'EU-West 2',
    stability: 85,
    lastEdited: '11/11/2023 11:30'
  },
  {
    owner: 'Charlotte Lee',
    status: 'Inactive',
    costs: '$0.00',
    region: 'US-East 1',
    stability: 0,
    lastEdited: '14/07/2023 14:20'
  },
  {
    owner: 'James Taylor',
    status: 'Live',
    costs: '$8,450.65',
    region: 'Asia-Pacific 2',
    stability: 98,
    lastEdited: '16/11/2023 10:10'
  },
  {
    owner: 'Amelia Clark',
    status: 'Archived',
    costs: '$4,670.30',
    region: 'EU-Central 1',
    stability: 55,
    lastEdited: '20/05/2023 16:55'
  },
  {
    owner: 'Benjamin Hall',
    status: 'Live',
    costs: '$7,890.15',
    region: 'US-West 1',
    stability: 96,
    lastEdited: '18/11/2023 12:40'
  }

];


