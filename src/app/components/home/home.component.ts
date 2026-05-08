import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  user: any = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const token = this.authService.getToken();
    if (token) {
      this.http.get('http://localhost:8000/api/users/me', {
        headers: { Authorization: `Bearer ${token}` }
      }).subscribe({
        next: (data) => this.user = data,
        error: () => this.router.navigate(['/login'])
      });
    }
  }

  logout(): void {
    this.authService.logout();
  }
}
