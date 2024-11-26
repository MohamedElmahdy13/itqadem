import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CascadeSelectModule } from 'primeng/cascadeselect';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CascadeSelectModule, FormsModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
})
export class SelectComponent {
  @Input() selectConfig!: SelectConfig;

  data: any[] = [
    {
      name: 'USA',
      code: 'US',
      states: [
        {
          name: 'California',
          cities: [
            { cname: 'Los Angeles', code: 'LA' },
            { cname: 'San Francisco', code: 'SF' },
          ],
        },
        {
          name: 'Texas',
          cities: [
            { cname: 'Houston', code: 'HOU' },
            { cname: 'Dallas', code: 'DAL' },
          ],
        },
      ],
    },
    {
      name: 'Canada',
      code: 'CA',
      states: [
        {
          name: 'Ontario',
          cities: [
            { cname: 'Toronto', code: 'TO' },
            { cname: 'Ottawa', code: 'OT' },
          ],
        },
        {
          name: 'Quebec',
          cities: [
            { cname: 'Montreal', code: 'MTL' },
            { cname: 'Quebec City', code: 'QC' },
          ],
        },
      ],
    },
  ];

  selectedCity: any;
}

type SelectConfig = {
  label: string;
  options: any[];
  optionLabelName: string;
};
[
  {
    name: 'USA',
    code: 'US',
    states: [
      {
        name: 'California',
        cities: [
          { cname: 'Los Angeles', code: 'LA' },
          { cname: 'San Francisco', code: 'SF' },
        ],
      },
      {
        name: 'Texas',
        cities: [
          { cname: 'Houston', code: 'HOU' },
          { cname: 'Dallas', code: 'DAL' },
        ],
      },
    ],
  },
  {
    name: 'Canada',
    code: 'CA',
    states: [
      {
        name: 'Ontario',
        cities: [
          { cname: 'Toronto', code: 'TO' },
          { cname: 'Ottawa', code: 'OT' },
        ],
      },
      {
        name: 'Quebec',
        cities: [
          { cname: 'Montreal', code: 'MTL' },
          { cname: 'Quebec City', code: 'QC' },
        ],
      },
    ],
  },
];
