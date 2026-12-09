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
| Invoice form | Send button, then in the pop-up | `.o_statusbar_buttons button[name='action_invoice_sent']`, `.modal button[name='action_send_and_print']` |
| Invoice form | Pay button | `button[name='action_register_payment']` |
| Register payment pop-up | Create Payment button | `.modal button[name='action_create_payments']` |

## web

| Screen | Used for | Selector |
|---|---|---|
| Form | Save button | `button.o_form_button_save` |
| Many2one drop-down | Option in the list | `.o-autocomplete--dropdown-item:not(.o_m2o_dropdown_option):has-text('{value}') >> nth=0` |
| Top menu | User menu | `button.o_user_menu` |
| User menu | Log out item | `.dropdown-item[data-menu='logout']` |
| Login page | Login / Password fields | `input[name='login']` / `input[name='password']` |
| Login page | Log in button | `.oe_login_buttons button.btn-primary:has-text('Log in')` |
| Form (text or drop-down field, not a date) | Replace the text in a field: click the field, `press` Control+a, `press` Backspace, then `fill` | `.o_field_widget[name='{field}'] input` |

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
| Customer portal `/my/orders/<id>` | Accept & Sign button, then in the pop-up | `a:has-text('Accept & Sign') >> nth=0`, `.modal button.o_portal_sign_submit` |
| Order form | Delivery smart button | `.oe_stat_button[name='action_view_delivery']` |

## mrp_mps

| Screen | Used for | Selector |
|---|---|---|
| Master Production Schedule | Forecasted Demand input of a product (month 1; then `press` Enter) | `tbody.o_mps_content:has-text('{product}') tr[name='demand_forecast'] input[data-date_index='0']` |
| Master Production Schedule | Order button of a product | `tbody.o_mps_content:has-text('{product}') tr[name='to_replenish'] .o_mrp_mps_procurement` |

## mrp

| Screen | Used for | Selector |
|---|---|---|
| Manufacturing order form | Gear (actions) button, then Split | `.o_control_panel button[data-hotkey='u']`, `.o-dropdown--menu .o-dropdown-item:has-text('Split')` |
| Split pop-up | Max Batch Size (then `press` Control+a, the number, Tab) | `.modal .o_field_widget[name='max_batch_size'] input` |
| Split pop-up | Split button | `.modal button[name='action_split']` |

## mrp_workorder

| Screen | Used for | Selector |
|---|---|---|
| Shop Floor (first time) | Activate work centers, one card, Confirm | `button:has-text('Activate your Work Centers')`, `.modal .o_workcenter_button:has-text('{workcenter}')`, `.modal footer button:has-text('Confirm')` |
| Shop Floor | Work center tab | `button.o_work_center_btn:has-text('{workcenter}')` |
| Shop Floor | Remove the MO Ready filter | `.o_searchview_facet .o_facet_remove` |
| Shop Floor card | Start button | `.o_mrp_display_record:has-text('{mo}') .o_mrp_display_record_start_btn` |
| Shop Floor card | Button of a step (ingredient, check, lot) | `.o_mrp_display_record:has-text('{mo}') .o_mrp_record_line:has-text('{step}') button >> nth=-1` |
| Shop Floor | Lot row in the ingredient pop-up | `.modal .o_data_row td >> nth=1` |
| Shop Floor | Measure input (click, `press` Control+a, then the digits, one key each) and Save | `.modal input.o_input`, `.modal button:has-text('Save')` |
| Shop Floor | Register Production: quantity, Generate Lot, Validate | `.modal input.o_input >> nth=0`, `.modal button:has-text('Generate Lot')`, `.modal button:has-text('Validate')` |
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
| Receipt Details pop-up | Lot cell, the lot input, Save | `.modal .o_data_row td[name='lot_name']`, `.modal .o_data_row.o_selected_row td[name='lot_name'] input`, `.modal .o_form_button_save` |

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
| Dashboard filter | Sales Order criteria (use `fill`, do not click first) | `input[placeholder='Select one or several criteria'] >> nth=1` |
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

The Matchmaking page comes from demo data: it only exists when demo data is installed.

| Screen | Used for | Selector |
|---|---|---|
| Matchmaking form | Name / Email | `form[data-model_name='res.partner'] input[name='name']` / `... input[name='email']` |
| Matchmaking form | Category checkbox | `label.s_website_form_check_label:text-is('{category}')` |
| Matchmaking form | Minimum / Maximum price | `input[name='x_min_price']` / `input[name='x_max_price']` |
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
| Calendar pop-up | Day (click arrival day, then departure day) | `.o_datetime_picker .o_date_item_cell:not(.o_out_of_range):has(div:text-is('{day}')) >> nth=0` |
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
