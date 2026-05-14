import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {

  trending = [
    {
      title: 'Quinoa Buddha Bowl',
      category: 'Healthy',
      offer: '20% OFF UPTO $80',
      rating: '4.5',
      time: '10-25 min',
      distance: '0.2 km',
      img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Avocado Toast',
      category: 'Burgers',
      offer: 'BUY 1 GET 1 FREE FOR TODAY',
      rating: '4.9',
      time: '30-45 min',
      distance: '0.6 km',
      img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Green Smoothie',
      category: 'Mexican',
      offer: 'FLAT $40 OFF ON COMBO',
      rating: '4.7',
      time: '35-55 min',
      distance: '0.9 km',
      img: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=900&q=80'
    }
  ];

  gallery = [
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1556911073-52527ac43761?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=700&q=80'
  ];

  faqs = [
    {
      question: 'What type of cuisine do you offer?',
      answer: 'We specialize in a variety of delicious dishes including local favorites, international cuisine, and chef-crafted signature meals made with fresh ingredients.',
      open: true
    },
    {
      question: 'Do you offer home delivery or takeaway?',
      answer: 'Yes, we offer both home delivery and takeaway for selected menu items.',
      open: false
    },
    {
      question: 'How can I make a reservation?',
      answer: 'You can make a reservation by clicking the Book Catering button.',
      open: false
    },
    {
      question: 'Do you have vegetarian or vegan options?',
      answer: 'Yes, we have vegetarian and vegan dishes available.',
      open: false
    },
    {
      question: 'What are your opening hours?',
      answer: 'We are open every day from 9 AM to 10 PM.',
      open: false
    },
    {
      question: 'Do you offer catering services for events?',
      answer: 'Yes, we offer catering services for private parties, weddings, and corporate events.',
      open: false
    },
    {
      question: 'Are your ingredients fresh and hygienic?',
      answer: 'Yes, all ingredients are fresh, clean, and handled with strict hygiene standards.',
      open: false
    }
  ];

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }
}