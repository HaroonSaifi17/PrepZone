import { Component, OnInit } from '@angular/core'
import { Router } from '@angular/router'

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.scss'],
})
export class ErrorComponent implements OnInit {
  errorMsg: string='Invalid Url'
  count:number=10
  constructor(private router: Router) {
    const state = this.router.getCurrentNavigation()?.extras.state
    this.errorMsg = state ? state?.['errorMsg'] : 'Invalid URL'
  }
  private timer?: number
  ngOnInit(): void {
    this.timer = window.setInterval(() => {
      if (--this.count === 0) this.navigateHome()
    }, 1000)
  }
  ngOnDestroy(): void {
    window.clearInterval(this.timer)
  }
  navigateHome():void{
    this.router.navigate([''])
  }
}
