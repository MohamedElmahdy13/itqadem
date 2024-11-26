import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product-img',
  templateUrl: './product-img.component.html',
  styleUrl: './product-img.component.scss',
  standalone: false,
})
export class ProductImgComponent {
  responsiveOptions: any;

  @Input() productsImages: any[] = [
    {
      itemImageSrc: 'assets/images/video-blog.png',
      thumbnailImageSrc: 'assets/images/video-blog.png',
    },
    {
      itemImageSrc: 'assets/images/video-blog.png',
      thumbnailImageSrc: 'assets/images/video-blog.png',
    },
  ];
}
