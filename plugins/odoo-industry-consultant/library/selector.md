# Selector library

## project

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='project.menu_main_pm']` |
| Projects kanban | Project card | `.o_kanban_record:has-text('{project}')` |
| Task form | Stage button in the status bar | `.o_statusbar_status button:has-text('{stage}')` |
| Task form | Customer field | `.o_field_widget[name='partner_id'] input` |

## garage_auto_repair

| Screen | Used for | Selector |
|---|---|---|
| Intervention kanban | Task card (not "Annual Maintenance") | `.o_kanban_record:has-text('Maintenance'):not(:has-text('Annual'))` |
| Task form | Vehicle field | `.o_field_widget[name='x_vehicle_id'] input` |
| Task form | Appointment type field | `.o_field_widget[name='x_appointment_type_id'] input` |
| Task form | Create Invoice button | `.o_statusbar_buttons button:has-text('Create Invoice')` |

## account

| Screen | Used for | Selector |
|---|---|---|
| Invoice form | Add a line | `.o_field_x2many_list_row_add button:has-text('Add a line')` |
| Invoice form | Product in the open line (click textarea, not input) | `.o_data_row.o_selected_row [name='product_and_description'] textarea` |
| Invoice form | Confirm button | `button[name='action_post']` |
| Invoice form | Send button, then in the pop-up (action 1 of 2) | `.o_statusbar_buttons button[name='action_invoice_sent']` |
| Invoice form | Send button, then in the pop-up (action 2 of 2) | `.modal button[name='action_send_and_print']` |
| Invoice form | Pay button | `button[name='action_register_payment']` |
| Register payment pop-up | Create Payment button | `.modal button[name='action_create_payments']` |

## web

| Screen | Used for | Selector |
|---|---|---|
| Form | Save button | `button.o_form_button_save` |
| Many2one drop-down | Option in the list (check position in live Odoo) | `.o-autocomplete--dropdown-item:not(.o_m2o_dropdown_option):has-text('{value}') >> nth=0` |
| Top menu | User menu | `button.o_user_menu` |
| User menu | Log out item | `.dropdown-item[data-menu='logout']` |
| Login page | Login / Password fields (action 1 of 2) | `input[name='login']` |
| Login page | Login / Password fields (action 2 of 2) | `input[name='password']` |
| Login page | Log in button | `.oe_login_buttons button.btn-primary:has-text('Log in')` |
| Form (text or drop-down field, not a date) | Replace the text in a field: click the field, `press` Control+a, `press` Backspace, then `fill` | `.o_field_widget[name='{field}'] input` |
| Any view | Back button in the breadcrumb (earlier crumbs are folded into ...) | `.o_breadcrumb .o_back_button a` |

## point_of_sale

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='point_of_sale.menu_point_root']` |
| Top menu | Configuration menu | `.o_menu_sections .dropdown-toggle:has-text('Configuration')` |
| Top menu | Settings item | `.dropdown-item[data-menu-xmlid='point_of_sale.menu_pos_global_settings']` |
| Top menu | Dashboard link | `.o_menu_sections a[data-menu-xmlid='point_of_sale.menu_pos_dashboard']` |
| Settings | Restrict Categories checkbox | `.o_setting_box:has-text('Restrict Categories') [name='pos_limit_categories'] input` |
| Dashboard | Open Register on a shop card | `.o_kanban_record:has-text('{shop}') button:has-text('Open Register')` |
| Opening cash pop-up | Open Register button | `.modal button.btn-primary:has-text('Open Register')` |
| Price display pop-up (shown when the register is opened for the first time) | Tax Included button | `.modal button[name='action_tax_included']` |
| Product screen | Customer button | `button.set-partner` |
| Choose Customer pop-up | Customer line | `.modal .partner-line:has(b:text-is('{customer}'))` |
| Product screen | Product card | `article.product:has(.product-name:text-is('{product}'))` |
| Product screen | Payment button | `button.pay-order-button` |
| Payment screen | Payment method | `.paymentmethod:has-text('{method}')` |
| Payment screen | Numpad key | `.payment-screen .numpad-button:text-is('{key}')` |
| Payment screen | Validate button | `button.validation-button` |
| Dashboard | Continue Selling on a shop card (when its session is already open) | `.o_kanban_record:has-text('{shop}') button:has-text('Continue Selling')` |
| Shop screen | New order (+) button | `button.list-plus-btn` |
| Shop screen | Product category button | `button.category-button:has-text('{category}')` |
| Product options window | Color swatch | `.modal label.configurator_color[data-color='{color}']` |
| Product options window | Option button (size, color) | `.modal .configurator_radio label:has(span:text-is('{option}'))` |
| Product options window | Add button | `.modal-footer button:text-is('Add')` |

## sale

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='sale.sale_menu_root']` |
| Quotations list | New button (opens the template list) | `button.o_list_button_add` |
| Quotations list | Quotation template in the New drop-down | `.o_sale_management_template:has-text('{template}') .text-truncate` |
| Quotation form | Customer field | `.o_field_widget[name='partner_id'] input` |
| Quotation form | Confirm button | `button[name='action_confirm']` |
| Quotations list | Open a quotation | `.o_data_row:has-text('{customer}'):has-text('Quotation') td[name='name']` |
| Order form | Create Invoice button | `.o_statusbar_buttons button:has-text('Create Invoice')` |
| Create invoice pop-up | Create Draft button | `.modal button[name='create_invoices']` |
| Quotation form | Remove a line (trash icon) | `.o_data_row:has-text('{product}') td.o_list_record_remove button` |
| Quotation form | Quantity cell of a line (then `press` Control+a, then the number) | `.o_data_row:has-text('{product}') td[name='sol_qty']` |
| Quotation form | Send button | `button[name='action_quotation_send']` |
| Send pop-up | Continue (first time only, document layout) | `.modal button[name='document_layout_save']` |
| Send pop-up | Send button (customer needs an email) | `.modal button[name='action_send_mail']` |
| Customer portal `/my/orders/<id>` | Accept & Sign button, then in the pop-up (action 1 of 2) (check position in live Odoo) | `a:has-text('Accept & Sign') >> nth=0` |
| Customer portal `/my/orders/<id>` | Accept & Sign button, then in the pop-up (action 2 of 2) | `.modal button.o_portal_sign_submit` |
| Order form | Delivery smart button | `.oe_stat_button[name='action_view_delivery']` |
| Quotation form | Other Info / Order Lines tab | `.o_notebook .nav-link:has-text('{tab}')` |
| Quotation form (Other Info tab) | Quotation template field (keeps the opportunity link; the New drop-down templates do not) | `.o_field_widget[name='sale_order_template_id'] input` |
| Order form | Projects smart button | `.oe_stat_button[name='action_view_project_ids']` |

## mrp_mps

| Screen | Used for | Selector |
|---|---|---|
| Master Production Schedule | Forecasted Demand input of a product (month 1; then `press` Enter) | `tbody.o_mps_content:has-text('{product}') tr[name='demand_forecast'] input[data-date_index='0']` |
| Master Production Schedule | Order button of a product | `tbody.o_mps_content:has-text('{product}') tr[name='to_replenish'] .o_mrp_mps_procurement` |

## mrp

| Screen | Used for | Selector |
|---|---|---|
| Manufacturing order form | Gear (actions) button, then Split (action 1 of 2) | `.o_control_panel button[data-hotkey='u']` |
| Manufacturing order form | Gear (actions) button, then Split (action 2 of 2) | `.o-dropdown--menu .o-dropdown-item:has-text('Split')` |
| Split pop-up | Max Batch Size (then `press` Control+a, the number, Tab) | `.modal .o_field_widget[name='max_batch_size'] input` |
| Split pop-up | Split button | `.modal button[name='action_split']` |

## mrp_workorder

| Screen | Used for | Selector |
|---|---|---|
| Shop Floor (first time) | Activate work centers, one card, Confirm (action 1 of 3) | `button:has-text('Activate your Work Centers')` |
| Shop Floor (first time) | Activate work centers, one card, Confirm (action 2 of 3) | `.modal .o_workcenter_button:has-text('{workcenter}')` |
| Shop Floor (first time) | Activate work centers, one card, Confirm (action 3 of 3) | `.modal footer button:has-text('Confirm')` |
| Shop Floor | Work center tab | `button.o_work_center_btn:has-text('{workcenter}')` |
| Shop Floor | Remove the MO Ready filter | `.o_searchview_facet .o_facet_remove` |
| Shop Floor card | Start button | `.o_mrp_display_record:has-text('{mo}') .o_mrp_display_record_start_btn` |
| Shop Floor card | Button of a step (ingredient, check, lot) (check position in live Odoo) | `.o_mrp_display_record:has-text('{mo}') .o_mrp_record_line:has-text('{step}') button >> nth=-1` |
| Shop Floor | Lot row in the ingredient pop-up (check position in live Odoo) | `.modal .o_data_row td >> nth=1` |
| Shop Floor | Measure input (click, `press` Control+a, then the digits, one key each) and Save (action 1 of 2) | `.modal input.o_input` |
| Shop Floor | Measure input (click, `press` Control+a, then the digits, one key each) and Save (action 2 of 2) | `.modal button:has-text('Save')` |
| Shop Floor | Register Production: quantity, Generate Lot, Validate (action 1 of 3) (check position in live Odoo) | `.modal input.o_input >> nth=0` |
| Shop Floor | Register Production: quantity, Generate Lot, Validate (action 2 of 3) | `.modal button:has-text('Generate Lot')` |
| Shop Floor | Register Production: quantity, Generate Lot, Validate (action 3 of 3) | `.modal button:has-text('Validate')` |
| Shop Floor card | Produce button | `.o_mrp_display_record:has-text('{mo}') button:has-text('Produce')` |

## stock

| Screen | Used for | Selector |
|---|---|---|
| Home menu | Inventory app icon | `.o_app[data-menu-xmlid='stock.menu_stock_root']` |
| Top menu | Operations menu | `.o_menu_sections .dropdown-toggle:has-text('Operations')` |
| Operations menu | Replenishment item | `.dropdown-item[data-menu-xmlid='stock.menu_reordering_rules_replenish']` |
| Replenishment list | Max quantity cell of a product (then press Control+a and the digits) | `.o_data_row:has(td[name='product_id']:has-text('{product}')) td[name='product_max_qty']` |
| Replenishment list | Save button | `.o_control_panel button.o_list_button_save` |
| Replenishment list | Select the line of a product | `.o_data_row:has(td[name='product_id']:has-text('{product}')) .o_list_record_selector input` |
| Replenishment list | Order button after a line is selected | `.o_control_panel button:text-is('Order')` |
| Replenishment list | Order button of a product | `.o_data_row:has(td[name='product_id']:has-text('{product}')) button:has-text('Order')` |
| Receipt / delivery form | Validate button | `button[name='button_validate']` |
| Receipt form | Details button of a line | `.o_data_row:has-text('{product}') button:has-text('Details')` |
| Receipt Details pop-up | Lot cell, the lot input, Save (action 1 of 3) | `.modal .o_data_row td[name='lot_name']` |
| Receipt Details pop-up | Lot cell, the lot input, Save (action 2 of 3) | `.modal .o_data_row.o_selected_row td[name='lot_name'] input` |
| Receipt Details pop-up | Lot cell, the lot input, Save (action 3 of 3) | `.modal .o_form_button_save` |

## construction_developer

| Screen | Used for | Selector |
|---|---|---|
| Quotation form | Check Cost Changes button | `.o_statusbar_buttons button:has-text('Check Cost Changes')` |
| Cost changes pop-up | Close button | `.modal .btn-close` |
| Sales order form | Progress smart button | `.oe_stat_button:has-text('Progress')` |
| Cost changes pop-up | Update button on a line | `.modal .o_data_row:has-text('{product}') button:has-text('Update')` |
| Delivery progress list | Increment Qty cell of a line (then `press` Control+a, then the number) | `.o_data_row:has-text('{product}') td[name='qty_producing']` |
| Delivery progress list | Select a line | `.o_data_row:has-text('{product}') .o_list_record_selector input` |
| Delivery progress list | Deliver button | `.o_selection_container button:has-text('Deliver')` |
| Delivery progress list | Back from the manufacturing order | `.o_breadcrumb .breadcrumb-item:has-text('Show Delivery Progress') a` |
| Quotation form (saved first, or the wand does nothing) | Magic wand on a line (opens the order's bill of materials) | `.o_data_row:has-text('{product}') button:has(i[data-icon='wand_stars'])` |
| Order BOM pop-up | Quantity cell of a component (then `press` Control+a, then the number) | `.modal .o_data_row:has-text('{component}') td[name='product_qty']` |
| Order BOM pop-up | Save button | `.modal .o_form_button_save` |
| Delivery progress list | Save the edited line (needed before the line can be selected) | `.o_control_panel button.o_list_button_save` |

## purchase

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='purchase.menu_purchase_root']` |
| RFQ form | Vendor field | `.o_field_widget[name='partner_id'] input` |
| RFQ form | Add a product | `.o_field_x2many_list_row_add button:has-text('Add a product')` |
| RFQ form | Product in the open line | `.o_data_row.o_selected_row [name='product_id'] input` |
| RFQ form | Unit price in the open line | `.o_data_row.o_selected_row [name='price_unit'] input` |
| RFQ form | Confirm Order button | `button[name='button_confirm']` |
| RFQ list | Open an RFQ | `.o_data_row:has-text('{vendor}'):has-text('RFQ') td[name='name']` |
| Order form | Receipt smart button | `.oe_stat_button[name='action_view_picking']` |
| RFQ list | Open an RFQ by its number | `.o_data_row:has-text('{number}') td[name='name']` |
| Order form | Receive button (opens the receipt) | `.o_form_statusbar button.btn-primary[name='action_view_picking']` |

## spreadsheet_dashboard

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='spreadsheet_dashboard.spreadsheet_dashboard_menu_root']` |
| Dashboards menu | A dashboard | `.o_dashboard_name:text-is('{dashboard}')` |
| Dashboard | Open the filter panel | `.o_control_panel .o_searchview_dropdown_toggler` |
| Dashboard filter | Sales Order criteria (use `fill`, do not click first) (check position in live Odoo) | `input[placeholder='Select one or several criteria'] >> nth=1` |
| Dashboard filter | Value in the list | `.o-autocomplete--dropdown-item:has-text('{order}')` |
| Dashboard filter | Filter button | `button:text-is('Filter')` |

## real_estate

| Screen | Used for | Selector |
|---|---|---|
| Home menu | Brokerage app icon | `.o_app[data-menu-xmlid='real_estate.properties_menu_root']` |
| Properties kanban | Property card | `.o_kanban_record:has-text('{property}')` |
| Property form | Matches / Buyers/Renters smart button | `.oe_stat_button:has-text('{button}')` |
| Matches kanban | Opportunity button on a contact card | `.o_kanban_record:has-text('{contact}') button:has-text('Opportunity')` |
| Property form | Back to the property from a smart button | `.o_breadcrumb .breadcrumb-item:has-text('{property}') a` |
| Opportunity form | Visit button (emails the booking link) | `.o_statusbar_buttons button:has-text('Visit')` |
| Opportunity form | Meeting smart button | `button[name='action_schedule_meeting']` |
| Meetings calendar | New button | `button.o-calendar-button-new` |

## property_listing

| Screen | Used for | Selector |
|---|---|---|
| Matchmaking form | Name / Email (action 1 of 2) | `form[data-model_name='res.partner'] input[name='name']` |
| Matchmaking form | Name / Email (action 2 of 2) | `form[data-model_name='res.partner'] input[name='email']` |
| Matchmaking form | Category checkbox | `label.s_website_form_check_label:text-is('{category}')` |
| Matchmaking form | Minimum / Maximum price (action 1 of 2) | `input[name='x_min_price']` |
| Matchmaking form | Minimum / Maximum price (action 2 of 2) | `input[name='x_max_price']` |
| Matchmaking form | Rooms drop-down (`select` action) | `.s_website_form_field:has(.s_website_form_label_content:text-is('Rooms')) select` |
| Matchmaking form | Notification box (required) | `label.s_website_form_check_label:has-text('I want to be notified')` |
| Matchmaking form | Submit | `.s_website_form_send` |

## booking_engine

| Screen | Used for | Selector |
|---|---|---|
| Home menu | Hotel app icon | `.o_app[data-menu-xmlid='booking_engine.booking_engine_menu_root']` |
| Top menu | Orders menu | `.o_menu_sections a[data-menu-xmlid='booking_engine.booking_engine_orders_menu']` |
| Orders kanban | New button | `.o_control_panel button.o-kanban-button-new` |
| Order form | Add a room line | `.o_field_x2many_list_row_add button:has-text('Add Line')` |
| Order form | Room in the open line (click textarea, then pick the option) | `.o_data_row.o_selected_row [name='product_and_description'] textarea` |
| Room options pop-up | Confirm button | `.modal button.btn-primary:has-text('Confirm')` |
| Order form | Arrival date field (opens the calendar) | `.o_field_widget[name='rental_start_date'] .o_input:not(.o_daterange_end)` |
| Calendar pop-up | Day (click arrival day, then departure day) (check position in live Odoo) | `.o_datetime_picker .o_date_item_cell:not(.o_out_of_range):has(div:text-is('{day}')) >> nth=0` |
| Calendar pop-up | Apply button | `.o_datetime_picker button:has-text('Apply')` |
| Order form | Check In button | `button[name='action_open_pickup']` |
| Order form | Check Out button | `button[name='action_open_return']` |
| Check in / check out pop-up | Validate button | `.modal button.btn-primary:has-text('Validate')` |
| City Tax pop-up | Save button | `.modal button.btn-primary:has-text('Save')` |

## pet_groomer

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='pet_groomer.menu_pets_root']` |
| Pets list | Pet row (open the profile) | `.o_data_row:has-text('{pet}') td[name='x_name']` |
| Pet form | Create Order button | `.o_form_statusbar button:has-text('Create Order')` |

## bike_leasing

| Screen | Used for | Selector |
|---|---|---|
| Quotation form | Pricelist / Recurring field (click it, then click the option in the list; the Until field only shows after this) | `.o_field_widget[name='pricelist_id'] input` |
| Quotation form | Until date field (`fill` the date, like 12/16/2027) | `.o_field_widget[name='x_auto_post_until'] input` |
| Quotation form | Add Line button | `.o_field_x2many_list_row_add button:has-text('Add Line')` |
| Quotation form | Product in the open line (then pick the option) | `.o_data_row.o_selected_row [name='product_and_description'] textarea` |
| Product configurator pop-up | Color swatch | `.modal label[title='{color}']` |
| Product configurator pop-up | Add an optional product | `.modal tr:has-text('{product}') button[name='sale_product_configurator_add_button']` |
| Product configurator pop-up | Confirm button | `.modal button[name='sale_product_configurator_confirm_button']` |
| Quotation form | Monthly Recurring Revenues field | `.o_field_widget[name='x_mrr']` |
| Delivery form | Disable SMS button in the SMS pop-up | `.modal button[name='dont_send_sms']` |
| Delivery form | Back to the sales order (check position in live Odoo) | `.o_breadcrumb .breadcrumb-item:not(.active) a >> nth=-1` |
| Invoice form | Until date / Recurring field (action 1 of 2) | `.o_field_widget[name='auto_post_until']` |
| Invoice form | Until date / Recurring field (action 2 of 2) | `.o_field_widget[name='auto_post']` |

## industry_real_estate

| Screen | Used for | Selector |
|---|---|---|
| Home menu | Leasing app icon | `.o_app[data-menu-xmlid='industry_real_estate.menu_root']` |
| Rental Contracts kanban | New button (opens the template list) | `.o_control_panel button.o-kanban-button-new` |
| Rental contract form | Property field | `.o_field_widget[name='x_property_id'] input` |
| Rental contract form | End date in the "From ... to" row (`fill` like 12/15/2027, then `press` Enter) | `.o_row:has(> span:text-is('to')) .o_field_widget[name='end_date'] input` |
| Rental contract form | Unit price cell of a line (then `press` Control+a and the digits) | `.o_data_row:has-text('{product}') td[name='price_unit']` |
| Top menu | Infrastructure menu, then Properties item (action 1 of 2) | `.o_menu_sections button[data-menu-xmlid='industry_real_estate.menu_properties_root']` |
| Top menu | Infrastructure menu, then Properties item (action 2 of 2) | `.dropdown-item[data-menu-xmlid='industry_real_estate.menu_properties_properties']` |
| Top menu | Schedule (availability Gantt) | `.o_menu_sections a[data-menu-xmlid='industry_real_estate.menu_availability']` |
| Properties kanban | Property card | `.o_kanban_record:has-text('{property}')` |
| Property form | Tab (`tenants_page`, `meter_readings_page`) | `.o_notebook .nav-link[name='{tab}']` |
| Property form | Tenant row (click the read-only Account cell; it opens nothing) | `.o_notebook .tab-pane.active .o_data_row:has-text('{tenant}') td[name='x_account']` |
| Property form | Add a line in the open tab | `.o_notebook .tab-pane.active .o_field_x2many_list_row_add button:has-text('Add a line')` |
| Property form, meter reading line | Meter / Date (`fill` like 12/16/2026, date is required) / Description (action 1 of 3) | `.o_data_row.o_selected_row [name='x_meter_id'] input` |
| Property form, meter reading line | Meter / Date (`fill` like 12/16/2026, date is required) / Description (action 2 of 3) | `.o_data_row.o_selected_row [name='x_date'] input` |
| Property form, meter reading line | Meter / Date (`fill` like 12/16/2026, date is required) / Description (action 3 of 3) | `.o_data_row.o_selected_row [name='x_description'] input` |
| Property form, meter reading line | Quantity cell (after the date; then `press` Control+a and the digits) | `.o_data_row.o_selected_row td[name='x_quantity']` |
| Schedule Gantt | Contract bar | `.o_gantt_pill:has-text('{contract}')` |

## appointment

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='appointment.main_menu_appointments']` |
| Appointment types kanban | Appointment type card (opens Staff Bookings) | `.o_kanban_record:has-text('{type}')` |
| Staff Bookings Gantt | New button | `.o_control_panel button.o_gantt_button_add` |
| New Booking pop-up | Remove an attendee tag | `.modal .o_field_widget[name='partner_ids'] .o_tag:has-text('{attendee}') .o_delete` |
| New Booking pop-up | Attendees field (`fill`, then pick the option) | `.modal .o_field_widget[name='partner_ids'] input` |
| New Booking pop-up | Staff field (click, `press` Control+a, `press` Backspace, `fill`, pick the option) | `.modal .o_field_widget[name='user_id'] input` |
| New Booking pop-up | Name field (click, `press` Control+a, `press` Backspace, `fill`) | `.modal .o_field_widget[name='name'] input` |
| New Booking pop-up | Save button | `.modal button.o_form_button_save` |
| Staff Bookings Gantt | Booking bar (opens the pop-over) | `.o_gantt_pill:has-text('{booking}')` |
| Booking pop-over | Status button (Check In, No Show) | `.o_popover button.o_appointment_calendar_popover_status_btn:has-text('{status}')` |

## crm

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='crm.crm_menu_root']` |
| Pipeline kanban | Opportunity card | `.o_kanban_record:has-text('{opportunity}')` |
| Opportunity form | New Quotation button | `button[name='action_sale_quotations_new']` |

## hr_timesheet

| Screen | Used for | Selector |
|---|---|---|
| Task form | Timesheets tab | `.o_notebook .nav-link[name='page_timesheets']` |
| Task form | Add a line in Timesheets | `div[name='timesheet_ids'] .o_field_x2many_list_row_add button:has-text('Add a line')` |
| Task form | Cell input of the open timesheet line (employee_id, name, unit_amount) | `div[name='timesheet_ids'] .o_selected_row td[name='{field}'] input` |

## night_clubs

| Screen | Used for | Selector |
|---|---|---|
| Website home page | TICKETS link of the party | `a[href*='/event/{event_slug}']:text-is('TICKETS')` |

## website_event

| Screen | Used for | Selector |
|---|---|---|
| Event page | Register button (desktop block; the mobile one is hidden) | `.d-lg-block button[data-bs-target='#modal_ticket_registration']` |
| Tickets window | + button of a ticket | `.o_wevent_ticket_selector[name='{ticket}'] button[data-increment-type='plus']` |
| Tickets window | Register button | `#modal_ticket_registration button[type='submit']` |
| Attendees window | Name / Email of attendee 1 (`{field}` = name or email) | `#modal_attendees_registration input[name*='1-{field}']` |
| Attendees window | Submit (Go to Payment for paid tickets) | `#modal_attendees_registration button[type='submit']` |

## payment

| Screen | Used for | Selector |
|---|---|---|
| Shop payment page | Pay now button (rendered twice, use the visible one) | `button[name='o_payment_submit_button']:visible` |

## payment_demo

| Screen | Used for | Selector |
|---|---|---|
| Shop payment page | Payment Details (test data) field | `input[name='customer_input']` |

## event

| Screen | Used for | Selector |
|---|---|---|
| Home menu | App icon | `.o_app[data-menu-xmlid='event.event_main_menu']` |
| Events kanban | Event card | `.o_kanban_record:has-text('{event}')` |
| Event form | Attendees smart button | `.oe_stat_button:has-text('Attendees')` |

## website

| Screen | Used for | Selector |
|---|---|---|
| Website header | Menu link by its URL (Rooms is `/shop` on the hotel site) | `header a.nav-link[href='{url}']:visible` |
| Website header | Cart icon | `header a[href='/shop/cart']:visible` |

## website_sale

| Screen | Used for | Selector |
|---|---|---|
| Shop page | Product name link on a card | `.oe_product:has-text('{product}') h6 a` |
| Product page | Drop-down attribute (`select` action; only one drop-down attribute on the page) | `.js_product select.js_variant_change` |
| Product page | Add to cart button (labelled Book on the hotel site; another add_to_cart exists lower on the page) | `#o_wsale_cta_wrapper button[name='add_to_cart']` |
| Order confirmation page | Thank you heading (shows ~10 s after Pay now; use as a final step without action) | `h3:has-text('Thank you for your order')` |

## website_sale_renting

| Screen | Used for | Selector |
|---|---|---|
| Product page | Rental start date field (opens the one-month calendar) | `#rental_product_start_date` |
| Product page calendar | Next month arrow | `.o_datetime_picker button:has(i[data-icon='chevron_forward'])` |
| Product page calendar | Day, start then end (weekend days are closed with the default rental calendar) | `.o_datetime_picker .o_date_item_cell:not(.o_out_of_range):has(div:text-is('{day}'))` |
| Product page | Close the calendar to apply the dates (click the Rental Period label) | `.o_wsale_product_details_content_section_renting .attribute_name strong` |

## payment_demo (express checkout)

| Screen | Used for | Selector |
|---|---|---|
| Cart page | Pay with Demo button | `button[data-bs-target^='#o_payment_demo_modal_']` |
| Demo Express Checkout pop-up | Pay button | `.modal.show button[name='o_payment_submit_button']` |
