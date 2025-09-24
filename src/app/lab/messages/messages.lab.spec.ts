import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';
import { provideZonelessChangeDetection } from '@angular/core';

describe('2-message component testing:', () => {
  let component: MessagesForLab;
  let fixture: ComponentFixture<MessagesForLab>;
  let messageService: MessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MessagesForLab],
      providers: [MessageService, provideZonelessChangeDetection()],
    });
    fixture = TestBed.createComponent(MessagesForLab);
    component = fixture.componentInstance;
    messageService = TestBed.inject(MessageService);
  });
  it('expect component template to be empty', () => {
    //Note: there is @if"messageService.messages.length" in line 1 in template
    fixture.detectChanges();
    const container = fixture.nativeElement.querySelector('#container');
    expect(container).toBeNull();
  });

  it('then expect div.msg to have the messages after setting it', () => {
    messageService.messages = [
      { id: 1, message: 'Test 1' },
      { id: 2, message: 'Test 2' },
    ];
    fixture.detectChanges();

    const msgs = fixture.nativeElement.querySelectorAll('.msg');
    expect(msgs.length).toBe(2);
    expect(msgs[0].textContent).toContain('Test 1');
    expect(msgs[1].textContent).toContain('Test 2');
  });
});